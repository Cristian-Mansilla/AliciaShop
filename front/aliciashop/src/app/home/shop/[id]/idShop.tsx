type PageProps = {
  params: Promise<{
    slug: string; 
  }>;
};

const fetchDataShop = async (category: string ) => {
  const response = await fetch(`https://tu-api.com/productos?categoria=${category}`);
  const items = await response.json();
  return items;
};

export const SlugShop = async ({ params }: PageProps) => {
  const { slug } = await params;

  // const itemsToRender = await fetchDataShop(slug);

  return (
    // UI PARA RENDERIZAR CADA ELEMENTO DE LA CATEGORIA CON MAP
    <>
      <div>
        <h1>AQUI SE RENDIZARIA LA CATEGORIA {slug}</h1>
      </div>
    </>
  );
};

export default SlugShop;
