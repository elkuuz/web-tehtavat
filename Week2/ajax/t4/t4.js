async function fetchData(url, options = {}) {
  try {
    const response = await fetch(url, options);

    // If HTTP status is not 2xx, throw an error
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Return JSON response
    return await response.json();
  } catch (error) {
    // Throw error to be handled by caller
    throw new Error(`Fetch failed: ${error.message}`);
  }
}

// Example usage
(async () => {
  const user = {
    name: "John Doe",
    job: "Developer",
  };

  const url = "https://reqres.in/api/users";
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "reqres-free-v1",
    },
    body: JSON.stringify(user),
  };

  try {
    const userData = await fetchData(url, options);
    console.log("User created:", userData);
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
})();
