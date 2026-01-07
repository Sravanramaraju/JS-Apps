// API calling with async await
// create an async function
const getDetails = async () => {
  // request data gathering logic :
  const userId = document.getElementById("inputTag").value;
  let para = document.getElementById("simple");
  let result = document.getElementById("sample");
  para.style.display = "block";
  //   Business Logic :
  try {
    const [userResult, postResult] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
    ]);
    const userdata = await userResult.json();
    const postdata = await postResult.json();
    result.innerHTML = `
    <h2>${userdata.name}</h2>
    <p>${userdata.email}</p>
    <h2>Posts : </h2>;
    <ul>
    ${postdata.map((item) => `<li> ${item.title} </li>`)} 
    </ul>`;
  } catch (error) {
    result.innerHTML = "<h3>Something went Wrong...</h3>";
  }
};
