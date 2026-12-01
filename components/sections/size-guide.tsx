import { SizeFinder } from '@/components/size-finder'
import { sizeChart } from '@/lib/size-chart'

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
            {sizeChart.map((row) => (
              <tr key={row.size} className="border-t border-white">
                <th
                  scope="row"
                  className="px-2.5 sm:px-4 py-3.5 text-left font-medium text-foreground"
                >
                  {row.size}
                </th>
                <td className="px-2.5 sm:px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.bust[0]}-{row.bust[1]}
                </td>
                <td className="px-2.5 sm:px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.waist[0]}-{row.waist[1]}
                </td>
                <td className="px-2.5 sm:px-4 py-3.5 text-right tabular-nums text-foreground">
                  {row.hips[0]}-{row.hips[1]}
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

      <SizeFinder />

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
