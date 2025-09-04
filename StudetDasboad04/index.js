function displayData(event) {
    event.preventDefault();
    const Name = document.getElementById('Name').value;
    const number = document.getElementById('number').value;
    const Gmail = document.getElementById('Gmail').value;
    const Gender = document.getElementById('Gender').value;

    document.getElementById('output').innerHTML =
        `name: ${Name}<br>
    Age: ${number}<br>
    Gmail: ${Gmail}<br>
    Gender:${Gender}`;
}

