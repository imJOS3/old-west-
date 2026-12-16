import { test, expect } from '@playwright/test'

test.describe('Booking flow (mobile viewport)', () => {
  test('book a service end to end and get a prefilled WhatsApp link', async ({ page, context }) => {
    // Don't actually navigate to WhatsApp when the confirm button opens a tab.
    await context.route('https://wa.me/**', (route) => route.abort())

    await page.goto('/')

    // Tap the first "Reservar este servicio" in the services section.
    await page
      .getByRole('link', { name: /reservar este servicio/i })
      .first()
      .click()

    await expect(page).toHaveURL(/\/reservar\?servicio=/)

    // Step: barber → "Cualquiera".
    await page.getByRole('button', { name: /cualquiera/i }).click()

    // Step: date → pick a future day (second option avoids a possibly-full "today").
    const dates = page.getByTestId('booking-date')
    await expect(dates.first()).toBeVisible()
    const dateCount = await dates.count()
    await dates.nth(dateCount > 1 ? 1 : 0).click()

    // Step: time → first available slot.
    const times = page.getByTestId('booking-time')
    await expect(times.first()).toBeVisible()
    await times.first().click()

    // Step: details.
    await page.getByLabel(/tu nombre/i).fill('Juan Pérez')
    await page.getByLabel(/teléfono/i).fill('3001234567')
    await page.getByTestId('confirm-whatsapp').click()

    // Confirmation screen shows a valid, prefilled wa.me link.
    const link = page.getByTestId('whatsapp-link')
    await expect(link).toBeVisible()
    const href = (await link.getAttribute('href')) ?? ''
    expect(href).toContain('https://wa.me/')

    const message = decodeURIComponent(href.split('text=')[1] ?? '')
    expect(message).toContain('quiero reservar')
    expect(message).toContain('Juan Pérez')
    expect(message).toContain('3001234567')
  })
})
