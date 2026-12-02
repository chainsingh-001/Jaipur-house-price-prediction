import re

def extract_property(card):

    property_id = card.get("data-listingid")

    title = get_title(card)

    locality = get_locality(card)

    seller = get_seller(card)

    configurations = get_configurations(card)

    properties = []

    for config in configurations:

        properties.append({

            "property_id": property_id,

            "title": title,

            "configuration": config["configuration"],

            "price": config["price"],

            "price_lakh": convert_price_to_lakh(config["price"]),

            "locality": locality,

            "seller": seller

        })

    return properties


def get_title(card):

    title = card.find("a", attrs={"data-q": "title"})

    return title.get_text(strip=True) if title else None


def get_locality(card):

    subtitle = card.find("div", attrs={"data-q": "subtitle"})

    if not subtitle:

        return None

    text = subtitle.get_text(" ", strip=True)

    if " in " not in text:

        return None

    locality = text.split(" in ")[1]

    locality = locality.replace(", Jaipur", "").strip()

    return locality


def get_seller(card):

    seller = card.find("div", class_="sellerName-label")

    return seller.get_text(strip=True) if seller else None


def get_configurations(card):

    containers = card.find_all(
        "div",
        attrs={"data-q": "property-config"}
    )

    print(f"Property Configs Found: {len(containers)}")

    configs = []

    for container in containers:

        print(container.prettify()[:500])   # print first 500 chars

        configuration = container.find(
            "div",
            class_=lambda x: x and "T_configurationStyle" in x
        )

        price = container.find(
            "div",
            class_=lambda x: x and "T_blackText" in x
        )

        print(
            "Configuration:",
            configuration.get_text(strip=True) if configuration else None
        )

        print(
            "Price:",
            price.get_text(strip=True) if price else None
        )

        configs.append({
            "configuration":
                configuration.get_text(strip=True) if configuration else None,

            "price":
                price.get_text(strip=True) if price else None
        })

    return configs


def convert_price_to_lakh(price):

    if not price:

        return None

    price = price.replace("₹", "").strip()

    numbers = re.findall(r"\d+\.?\d*", price)

    if len(numbers) == 0:

        return None

    value = float(numbers[0])

    if "Cr" in price:

        return value * 100

    return value