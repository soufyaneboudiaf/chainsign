import { apiRequest, queryClient } from "./queryClient";
import { getAuthToken } from "./auth";

const authFetch = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
};

// Document API
export async function uploadDocument(file: File) {
  const token = getAuthToken();
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/documents/upload", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload document");
  }

  const data = await response.json();
  queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
  return data;
}

export async function getDocuments() {
  const response = await authFetch("/api/documents");
  if (!response.ok) {
    throw new Error("Failed to fetch documents");
  }
  return response.json();
}

export async function getDocument(id: string) {
  const response = await authFetch(`/api/documents/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch document");
  }
  return response.json();
}

// Signature API
export async function createSignature(
  documentId: string,
  signatureData: string,
  signatureType: string
) {
  const token = getAuthToken();
  const response = await fetch("/api/signatures", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      documentId,
      signatureData,
      signatureType,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to create signature");
  }

  const data = await response.json();
  queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
  queryClient.invalidateQueries({ queryKey: ["/api/documents", documentId] });
  return data;
}

export async function getSignature(documentId: string) {
  const response = await authFetch(`/api/signatures/${documentId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch signature");
  }
  return response.json();
}

// Blockchain API
export async function storeOnBlockchain(documentId: string, walletAddress: string) {
  const token = getAuthToken();
  const response = await fetch("/api/blockchain/store", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      documentId,
      walletAddress,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to store on blockchain");
  }

  const data = await response.json();
  queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
  queryClient.invalidateQueries({ queryKey: ["/api/documents", documentId] });
  return data;
}

export async function getBlockchainRecord(documentId: string) {
  const response = await authFetch(`/api/blockchain/${documentId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch blockchain record");
  }
  return response.json();
}
