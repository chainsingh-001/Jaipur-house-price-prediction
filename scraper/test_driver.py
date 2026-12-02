from driver import get_driver

driver = get_driver()

driver.get("https://www.google.com")

print(driver.title)

input("Press Enter to close browser...")

driver.quit()