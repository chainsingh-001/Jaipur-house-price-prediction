from driver import get_driver

from constants import (
    HOUSING_URL,
    SCROLL_DELAY,
    MAX_SCROLLS
)

from scraper_service import (
    scroll_to_load_all,
    scrape_page,
    save_dataset
)

from housing_extractors import extract_property


driver = get_driver()

driver.get(HOUSING_URL)

print("Loading Housing.com properties...")

scroll_to_load_all(
    driver,
    SCROLL_DELAY,
    MAX_SCROLLS
)

properties = scrape_page(
    driver,
    extract_property,
    'article'
)

driver.quit()

save_dataset(
    properties,
    "data/raw/housing_jaipur.csv"
)