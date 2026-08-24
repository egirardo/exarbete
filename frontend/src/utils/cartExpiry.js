export const CART_STORAGE_KEY = "cartData";
export const CART_TTL_MS = 5 * 60 * 60 * 1000; // 5 hours

export function buildCartData(items, ttlMs = CART_TTL_MS) {
	return {
		items,
		expiry: Date.now() + ttlMs,
	};
}

export function parseStoredCart(rawValue) {
	if (!rawValue) {
		return null;
	}

	let parsed;
	try {
		parsed = JSON.parse(rawValue);
	} catch (error) {
		return null;
	}

	const isValidData =
		parsed && Array.isArray(parsed.items) && typeof parsed.expiry === "number";

	return isValidData ? parsed : null;
}

export function getRemainingCartMs(cartData) {
	if (!cartData || typeof cartData.expiry !== "number") {
		return 0;
	}

	return Math.max(0, cartData.expiry - Date.now());
}
