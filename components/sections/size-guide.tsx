const sizes = [
  { size: 'S', bust: '83-90', waist: '66-74', hips: '90-98' },
  { size: 'M', bust: '90-97', waist: '74-80', hips: '98-104' },
  { size: 'L', bust: '97-104', waist: '80-88', hips: '104-112' },
  { size: 'XL', bust: '104-113', waist: '88-98', hips: '112-119' },
  { size: 'XXL', bust: '113-123', waist: '98-108', hips: '119-127' },
]

export function SizeGuide() {
  return (
    <section
      id="size-guide"
      aria-labelledby="size-guide-heading"
      className="mx-auto w-full max-w-6xl px-3 py-12 sm:px-5"
    >
      <h2
        data-aos="fade-up"
        id="size-guide-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        Size guide
      </h2>
      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="mt-2 text-base leading-relaxed text-muted-foreground"
      >
        Body measurements in centimetres.
      </p>

      <div
        data-aos="fade-up"
        className="mt-6 overflow-hidden rounded-3xl bg-neutral-100 p-2 sm:max-w-2xl"
      >
        <table className="w-full border-collapse text-left text-base">
          <caption className="sr-only">
            Size chart with bust, waist and hip measurements in centimetres
          </caption>
          <thead>
            <tr className="text-sm text-muted-foreground">
              <th scope="col" className="px-2.5 sm:px-4 py-3 font-medium">
                Size
              </th>
              <th scope="col" className="px-2.5 sm:px-4 py-3 text-right font-medium">
                Bust
              </th>
              <th scope="col" className="px-2.5 sm:px-4 py-3 text-right font-medium">
                Waist
              </th>
              <th scope="col" className="px-2.5 sm:px-4 py-3 text-right font-medium">
                Hips
              </th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((row) => (
              <tr key={row.size} className="border-t border-white">
                <th
                  scope="row"
                  className="px-2.5 sm:px-4 py-3.5 text-left font-medium text-foreground"
                >
                  {row.size}
                </th>
                <td className="px-2.5 sm:px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.bust}
                </td>
                <td className="px-2.5 sm:px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.waist}
                </td>
                <td className="px-2.5 sm:px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.hips}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="mt-5 text-base leading-relaxed text-muted-foreground sm:max-w-2xl"
      >
        How to measure: bust around the fullest part, waist around the narrowest
        part, hips around the fullest part. Keep the tape level. If your bust
        and hips fall in different sizes, choose the larger size for skirts,
        trousers and fitted dresses, and go by your bust for tops. This is a
        guide, and fit can differ between styles.
      </p>

      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="mt-5 text-lg leading-relaxed text-foreground sm:max-w-2xl"
      >
        Not sure about your size? Tap Enquire and our team will check for you.
      </p>
    </section>
  )
}
