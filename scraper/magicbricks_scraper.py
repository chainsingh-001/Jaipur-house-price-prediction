from driver import get_driver
from bs4 import BeautifulSoup
from extractors import extract_property
import pandas as pd
import time

URL = "https://www.magicbricks.com/property-for-sale/residential-real-estate?&cityName=Jaipur&proptype=Multistorey-Apartment,Builder-Floor-Apartment,Penthouse,Studio-Apartment,Residential-House,Villa&category=S&mbTrackSrc=tabChange"

def scroll_to_load_all(driver, pause_time=10, max_scrolls=100):

    last_height = driver.execute_script(
        "return document.body.scrollHeight"
    )

    scroll_count = 0

    while scroll_count < max_scrolls:

        driver.execute_script(
            "window.scrollTo(0, document.body.scrollHeight);"
        )

        time.sleep(pause_time)

        new_height = driver.execute_script(
            "return document.body.scrollHeight"
        )

        print(f"Scroll {scroll_count + 1}")

        if new_height == last_height:
            print("No more content loaded.")
            break

        last_height = new_height
        scroll_count += 1

def scrape_page(driver):

    html = driver.page_source

    soup = BeautifulSoup(html, "lxml")

    cards = soup.find_all("div", class_="mb-srp__list")

    print(f"Cards Found: {len(cards)}")

    properties = []

    skipped = 0

    for card in cards:

        try:

            property_data = extract_property(card)

            if property_data is None:
                skipped += 1
                continue

            properties.append(property_data)

        except Exception as e:

            print(e)

    print(f"Collected: {len(properties)}")
    print(f"Skipped: {skipped}")

    return properties


driver = get_driver()

driver.get(URL)

print("Loading all properties...")

scroll_to_load_all(driver)

properties = scrape_page(driver)

driver.quit()

df = pd.DataFrame(properties)

df.to_csv(
    "data/raw/magicbricks_jaipur.csv",
    index=False
)

print("Dataset saved successfully!")
print(df.shape)
print(df.isnull().sum())






# from driver import get_driver

# from extractors import extract_property

# from scraper_service import (
#     scroll_to_load_all,
#     scrape_page,
#     save_dataset
# )

# from constants import (
#     MAGICBRICKS_URL,
#     SCROLL_DELAY,
#     MAX_SCROLLS
# )


# driver = get_driver()

# driver.get(MAGICBRICKS_URL)

# print("Loading MagicBricks listings...")

# scroll_to_load_all(
#     driver,
#     SCROLL_DELAY,
#     MAX_SCROLLS
# )

# properties = scrape_page(
#     driver,
#     extract_property
# )

# driver.quit()

# save_dataset(
#     properties,
#     "data/raw/magicbricks_jaipur.csv"
# )