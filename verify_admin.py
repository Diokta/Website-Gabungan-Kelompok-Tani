import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Admin Poktan
        print("Capturing Admin Poktan Overview...")
        await page.goto('http://localhost:3000/admin/poktan')
        await page.screenshot(path='/home/jules/verification/admin_poktan_overview.png', full_page=True)

        print("Capturing Admin Poktan Produk...")
        await page.goto('http://localhost:3000/admin/poktan/produk')
        await page.screenshot(path='/home/jules/verification/admin_poktan_produk.png', full_page=True)

        # Super Admin
        print("Capturing Super Admin Overview...")
        await page.goto('http://localhost:3000/admin/super')
        await page.screenshot(path='/home/jules/verification/super_admin_overview.png', full_page=True)

        print("Capturing Super Admin Pesanan...")
        await page.goto('http://localhost:3000/admin/super/pesanan')
        await page.screenshot(path='/home/jules/verification/super_admin_pesanan.png', full_page=True)

        print("Capturing Super Admin Keuangan...")
        await page.goto('http://localhost:3000/admin/super/keuangan')
        await page.screenshot(path='/home/jules/verification/super_admin_keuangan.png', full_page=True)

        await browser.close()

if __name__ == '__main__':
    asyncio.run(run())
