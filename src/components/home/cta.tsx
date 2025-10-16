
import Link from "next/link"
import Image from "next/image"

const tabs = [
  {title:'Style your site exactly the way you want', icon: 'dashboard-icon.svg'},
  {title:'Create animations and interactions visually', icon: 'bolt-icon.svg'},
  {title:'Create content-rich pages with Webflow’s CMS', icon: 'db-icon.svg'},
  {title:'Choose how you publish your site', icon: 'external-icon.svg'},
]

export default function CTA() {
  return <section className='py-30'>
    <div className="max-w-7xl mx-auto space-y-6">
      <h2 className='font-medium text-7xl max-w-4xl'>Creative power that goes
        beyond templates</h2>
      <p className='text-xl max-w-xl'>You design, we generate the code — for everything
        from fully custom layouts to complex animations</p>
      <Link href={'/contact'} className='bg-primary text-white px-6 py-4 font-semibold '>Start Building</Link>
    </div>
    <div className="relative mt-20 max-w-[1536px] mx-auto">
      <div className="flex">

        <div className="basis-7/12">
          
        </div>
        <div className="basis-5/12 bg-[#1B1B1B] py-20 pl-20">
          <div className='bg-gradient-to-b from-[#BBBBBB33] to-[#00000000]'>
            <Image src={'/images/app-view.png'} width={521} height={561} alt='App View'  />
          </div>
        </div>

        <div className="absolute inset-0 max-w-7xl mx-auto">
          <div className="w-7/12">
            <div className="p-8 bg-white shadow-2xl max-w-xl">
              <div className="flex gap-4">
                <div>
                  <Image src={'/images/pointer-icon.svg'} width={24} height={24} alt='Pointer Icon' />
                </div>
                <div>
                  <h3 className='text-primary font-semibold mb-2 '>Fully customize the structure of every page</h3>
                  <p className='max-w-md'>Drag in unstyled HTML elements to build exactly what you want — then turn footers, nav bars, and more into
                    components you can reuse.
                  </p>
                </div>
              </div>
            </div>
            <div className="max-w-xl">
              {tabs.map((tab, idx) => <div key={`tab-${idx}`} className='border-b border-[#E4E4E4] p-8 flex items-center gap-8'>
                <Image src={`/images/${tab.icon}`} width={32} height={32} alt={tab.title} />
                <h4 className='font-medium text-lg text-[#444444] '>{tab.title}</h4>
              </div>)}
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
}
