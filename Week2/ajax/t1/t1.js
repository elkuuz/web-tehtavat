async function getUser() {
  const url = "https://reqres.in/api/users/1";

  try {
    const response = await fetch(url, {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    });

    const data = await response.json();
    console.log("GET response:", data);
  } catch (error) {
    console.error("Error fetching user:", error);
  }
}

getUser();
