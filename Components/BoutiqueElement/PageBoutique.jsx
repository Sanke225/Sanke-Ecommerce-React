function PageBoutique() {

  const images = [
    "/marque1.webp",
    "/marque13.webp",
    "/marque19.webp",
    "/marque3.webp",
    "/marque34.webp",
    "/marque28.webp",
    "/marque18.webp",
    "/marque36.webp",
  ];


  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 justify-center items-center max-w-2xl lg:max-w-[80%] mx-auto px-20 lg:px-0">
      { images.map((image, index) => (
        <>
          <img key={index} src={image} className="w-40 hover:translate-2 duration-1000" alt={`image-${index}`} />
        </>
      )) }
    </div>
  )
}

export default PageBoutique
