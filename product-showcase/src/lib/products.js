
const API_URL = "https://fakestoreapi.com/products";

export async function getProducts() {
    const response = await fetch(`${API_URL}?limit=5`);

    if (!response.ok) {
        throw new Error(
            `Failed to fetch products: ${response.status}`
        );
    }

    return response.json();
}

export async function getProductById(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(
            `Failed to fetch product: ${response.status}`
        );
    }

    return response.json();
}
