export const fetchAPI = async (url, method = "GET", body) => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5001" + url, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // 🔥 REQUIRED
    },
    body: body ? JSON.stringify(body) : null,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.msg || "Unauthorized");
  }

  return data;
};
