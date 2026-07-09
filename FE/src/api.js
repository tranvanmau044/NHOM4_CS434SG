const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "API request failed.");
  }

  return data;
}

export function fetchLibraryData() {
  return request("/library-data");
}

export function createBorrow(transaction, borrowedBookIds, memberId) {
  return request("/borrows", {
    method: "POST",
    body: JSON.stringify({ transaction, borrowedBookIds, memberId })
  });
}

export function returnBooks(transactionId, returnedBookIds, finePaid, returnDate, notes) {
  return request(`/returns/${transactionId}`, {
    method: "PUT",
    body: JSON.stringify({ returnedBookIds, finePaid, returnDate, notes })
  });
}

export function renewTransaction(transactionId, newDueDate) {
  return request(`/transactions/${transactionId}/renew`, {
    method: "PUT",
    body: JSON.stringify({ newDueDate })
  });
}
