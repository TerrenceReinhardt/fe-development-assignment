const API_URL = "https://fakestoreapi.com/products";

export async function getProducts() {
    const response = await fetch(`${API_URL}?limit=5`, {
        cache: "no-store"
    });

    if (!response.ok) {
        throw new Error(
            `Failed to fetch products: ${response.status}`
        );
    }

    return response.json();
}

export async function getProductById(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        cache: "no-store"
    });

    if (!response.ok) {
        return null;
    }

    return response.json();
}