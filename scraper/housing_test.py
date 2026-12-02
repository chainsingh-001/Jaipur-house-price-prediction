from driver import get_driver
from bs4 import BeautifulSoup

URL = "https://housing.com/in/buy/searches/M8vP268dw8h2rtw7ykpy"

driver = get_driver()

driver.get(URL)

input("Press Enter after the page finishes loading...")

soup = BeautifulSoup(driver.page_source, "lxml")

cards = soup.find_all("article")

print("Cards:", len(cards))
with open("housing_card.html", "w", encoding="utf-8") as f:
    f.write(cards[0].prettify())

print("Saved first card.")
driver.quit()