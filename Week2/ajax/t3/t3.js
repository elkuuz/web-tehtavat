async function getError() {
  const url = "https://reqres.in/api/unknown/23";

  try {
    const response = await fetch(url, {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("GET response:", data);
  } catch (error) {
    console.error("Error fetching user:", error);
  }
}

getError();
