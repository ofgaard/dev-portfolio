const Hello = async ({ params }) => {
  const { id } = await params;

  const res = await fetch(
    `https://ofgaard.wasmer.app/wp-json/wp/v2/portfolio/${id}`,
    { next: { revalidate: 60 } }
  );

  const project = await res.json();

  console.log(project.acf.description);

  return (
    <div>
    <h1>{project.title.rendered}</h1>
    <h2>{project.acf.live_url}</h2>
    <h3>{project.acf.description}</h3>
    <h3>{project.acf.stack}</h3>
    </div>
  );
};

export default Hello;