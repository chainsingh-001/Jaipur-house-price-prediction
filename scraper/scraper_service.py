from bs4 import BeautifulSoup
import pandas as pd
import time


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

        print(f"Scroll {scroll_count+1}")

        if new_height == last_height:
            print("No more content loaded.")
            break

        last_height = new_height
        scroll_count += 1


def scrape_page(driver, extractor,  card_selector):

    html = driver.page_source

    soup = BeautifulSoup(html, "lxml")

    if card_selector == "article":

        cards = soup.find_all("article")

    else:

        cards = soup.find_all(
            "div",
            class_=card_selector
        )

    print(f"Cards Found : {len(cards)}")

    properties = []

    skipped = 0

    for card in cards:

        try:

            property_list = extractor(card)

            print(
                f"Configurations found: {len(property_list)}"
            )

            if len(property_list) == 0:
                with open("skipped_card.html", "w", encoding="utf-8") as f:
                    f.write(card.prettify())
                skipped += 1
                continue

            properties.extend(property_list)

        except Exception as e:

            skipped += 1
            print(e)

    print(f"Collected : {len(properties)}")
    print(f"Skipped   : {skipped}")

    return properties


def save_dataset(properties, filepath):

    df = pd.DataFrame(properties)

    df.to_csv(
        filepath,
        index=False
    )

    print("\nDataset saved successfully!")

    print(df.shape)

    print(df.isnull().sum())

    return df