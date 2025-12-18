export default async function getPortfolioPosts() {
    try {
        return await fetch("https://ofgaard.wasmer.app/wp-json/wp/v2/portfolio?per_page=6&_embed", {
            next: { revalidate: 60 },
        }).then((res) => res.json());
    } catch (error) {
        console.error("Error fetching portfolio posts:", error);
        return [];
    }
}
