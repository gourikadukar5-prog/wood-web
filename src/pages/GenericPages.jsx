const GenericPage = ({ title, content }) => (
  <div className="bg-wood-50 min-h-[70vh] py-16">
    <div className="container mx-auto px-4 max-w-4xl">
      <h1 className="text-4xl font-serif font-bold text-wood-900 mb-8">{title}</h1>
      <div className="bg-white p-8 rounded-md shadow-sm border border-wood-100 prose max-w-none text-wood-600">
        {content}
      </div>
    </div>
  </div>
)

export const Privacy = () => <GenericPage title="Privacy Policy" content={<p>This is the privacy policy page. We respect your privacy and protect your data.</p>} />
export const Terms = () => <GenericPage title="Terms & Conditions" content={<p>These are the terms and conditions for using WoodCraft Furniture.</p>} />
export const Services = () => <GenericPage title="Our Services" content={<p>We offer custom furniture design, interior consultation, and white-glove delivery.</p>} />
export const Gallery = () => <GenericPage title="Our Gallery" content={<p>A showcase of our past custom projects and workshop photos.</p>} />
