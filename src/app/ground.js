// The header and the browser's own bar take the colour of the page behind them.
export function setGround(orange) {
  document.documentElement.toggleAttribute('data-orange', orange)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', orange ? '#ff9c30' : '#ffffff')
}
