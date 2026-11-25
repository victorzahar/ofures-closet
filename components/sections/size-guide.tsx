const sizes = [
  { size: 'UK 8', bust: '84', waist: '66', hips: '91' },
  { size: 'UK 10', bust: '88', waist: '70', hips: '95' },
  { size: 'UK 12', bust: '92', waist: '74', hips: '99' },
  { size: 'UK 14', bust: '96', waist: '78', hips: '103' },
  { size: 'UK 16', bust: '101', waist: '83', hips: '108' },
  { size: 'UK 18', bust: '106', waist: '88', hips: '113' },
]

export function SizeGuide() {
  return (
    <section
      id="size-guide"
      aria-labelledby="size-guide-heading"
      className="mx-auto w-full max-w-6xl px-3 py-12 sm:px-5"
    >
      <h2
        id="size-guide-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        Size guide
      </h2>
      <p className="mt-2 text-base leading-relaxed text-muted-foreground">
        Body measurements in centimetres.
      </p>

      <div className="mt-6 overflow-hidden rounded-3xl bg-neutral-100 p-2 sm:max-w-2xl">
        <table className="w-full border-collapse text-left text-base">
          <caption className="sr-only">
            Size chart with bust, waist and hip measurements in centimetres
          </caption>
          <thead>
            <tr className="text-sm text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-medium">
                Size
              </th>
              <th scope="col" className="px-4 py-3 text-right font-medium">
                Bust
              </th>
              <th scope="col" className="px-4 py-3 text-right font-medium">
                Waist
              </th>
              <th scope="col" className="px-4 py-3 text-right font-medium">
                Hips
              </th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((row) => (
              <tr key={row.size} className="border-t border-white">
                <th
                  scope="row"
                  className="px-4 py-3.5 text-left font-medium text-foreground"
                >
                  {row.size}
                </th>
                <td className="px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.bust}
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.waist}
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.hips}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-lg leading-relaxed text-foreground sm:max-w-2xl">
        Not sure about your size? Tap Enquire and our team will check for you.
      </p>
    </section>
  )
}
