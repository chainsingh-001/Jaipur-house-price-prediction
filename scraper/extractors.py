from bs4 import BeautifulSoup
from utils import convert_price_to_lakh
from utils import convert_area_to_sqft
from utils import convert_price_to_lakh, convert_area_to_sqft
import re

def extract_property(card):

    price_text, price_lakh = get_price(card)

    property_data = {
        "title": get_title(card),
        "price": price_text,
        "price_lakh": price_lakh,
        "area_sqft": get_area(card),
        "bathrooms": get_bathrooms(card),
        "furnishing": get_furnishing(card),
        "society": get_society(card),
        "parking": get_parking(card),
        "status": get_status(card),
        "locality": get_locality(card),
        "bhk": get_bhk(card),
        "transaction": get_transaction(card)
    }

    return property_data




def get_summary_value(card, summary_name):
    """
    Returns the value of a summary field.

    Example:
    summary_name = "super-area"  -> "2618 sqft"
    summary_name = "bathroom"    -> "4"
    summary_name = "furnishing"  -> "Unfurnished"
    """

    item = card.find(
        "div",
        attrs={"data-summary": summary_name}
    )

    if not item:
        return None

    value = item.find(
        "div",
        class_="mb-srp__card__summary--value"
    )

    if not value:
        return None

    return value.get_text(strip=True)



def get_title(card):

    title = card.find(
        "h2",
        class_="mb-srp__card--title"
    )

    return title.get_text(strip=True) if title else None



def get_price(card):

    price = card.find(
        "div",
        class_="mb-srp__card__price--amount"
    )

    if not price:
        return None, None

    price_text = price.get_text(" ", strip=True)

    return price_text, convert_price_to_lakh(price_text)



def get_area(card):

    area_types = [
        "super-area",
        "built-up-area",
        "carpet-area",
        "plot-area"
    ]

    for area_type in area_types:

        value = get_summary_value(card, area_type)

        if value:
            return convert_area_to_sqft(value)

    return None



def get_bathrooms(card):

    value = get_summary_value(card, "bathroom")

    if not value:
        return None

    match = re.search(r"\d+", value)

    if match:
        return int(match.group())

    return None



def get_furnishing(card):

    return get_summary_value(
        card,
        "furnishing"
    )



def get_society(card):

    return get_summary_value(
        card,
        "society"
    )



def get_parking(card):

    return get_summary_value(
        card,
        "parking"
    )



def get_status(card):

    return get_summary_value(
        card,
        "status"
    )


def get_bhk(card):
    title = get_title(card)

    if not title:
        return None

    match = re.search(r"(\d+)\s*BHK", title, re.IGNORECASE)

    if match:
        return int(match.group(1))

    return None



def get_locality(card):
    title = get_title(card)

    if not title:
        return None

    parts = [p.strip() for p in title.split(",")]

    # Remove city
    if parts and parts[-1].lower() == "jaipur":
        parts.pop()

    # If society exists, remove it
    society = get_society(card)

    if society:
        parts = [p for p in parts if p.lower() != society.lower()]

    if parts:
        return parts[-1]

    return None


def get_transaction(card):
    return get_summary_value(card, "transaction")


def get_property_id(card):
    card_id = card.get("id")

    if card_id:
        return card_id.replace("cardid", "")

    return None