// concept of json Object : property name is written in double courtations
// JSON : Java Script Object Notation
// XML and JSON differnce of communication between client and server
// API calling with async() await()
const postsInfo = async () => {
  try {
    const result = await fetch("https://jsonplaceholder.typicode.com/todos/1"); //fetch method retreives data from a API
    const data = await result.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
postsInfo();
