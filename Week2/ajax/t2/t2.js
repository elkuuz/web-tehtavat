async function createUser() {
  const url = "https://reqres.in/api/users";

  const payload = {
    name: "John Doe",
    job: "Software Developer",
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "reqres-free-v1",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    console.log("POST response:", data);
  } catch (error) {
    console.error("Error creating user:", error);
  }
}

createUser();
