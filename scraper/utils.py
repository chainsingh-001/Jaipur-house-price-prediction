import re

def clean_price(price):
    """
    Converts:
    ₹85 Lac -> 85
    ₹1.2 Cr -> 120
    """

    if not price:
        return None

    price = price.replace(",", "").strip()

    number = re.findall(r"\d+\.?\d*", price)

    if not number:
        return None

    value = float(number[0])

    if "Cr" in price:
        value *= 100

    return value


def clean_area(area):

    number = re.findall(r"\d+", area)

    if number:
        return int(number[0])

    return None

def convert_price_to_lakh(price_text):
    """
    Examples:
    ₹1.70 Cr  -> 170.0
    ₹85 Lac   -> 85.0
    """

    if not price_text:
        return None

    text = price_text.replace(",", "").strip()

    number = re.findall(r"\d+\.?\d*", text)

    if not number:
        return None

    value = float(number[0])

    if "Cr" in text:
        value *= 100

    return value

def convert_area_to_sqft(area_text):
    """
    Examples:
    2618 sqft -> 2618
    1800 Sq-ft -> 1800
    """

    if not area_text:
        return None

    match = re.search(r"\d+", area_text.replace(",", ""))

    if match:
        return int(match.group())

    return None