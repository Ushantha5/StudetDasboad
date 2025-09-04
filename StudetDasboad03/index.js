function displayData(event) {
    event.preventDefault();
    const fullname = document.getElementById('fullname').value;

    document.getElementById('output').innerHTML = `name: ${fullname}`;


}