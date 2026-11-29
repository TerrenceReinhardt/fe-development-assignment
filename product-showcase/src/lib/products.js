const API_URL = "https://fakestoreapi.com/products";

export async function getProducts() {
    const response = await fetch(`${API_URL}?limit=5`, {
        next: { revalidate: 3600 }
    });

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    return response.json();
}

export async function getProductById(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        next: { revalidate: 3600 }
    });

    if (!response.ok) {
        return null;
    }

    return response.json();
}