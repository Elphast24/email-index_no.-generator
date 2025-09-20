const names = [];
const year = 2023;

function addTableRow() {
    // Get values from the form inputs
    const firstname = document.getElementById('firstname').value;
    const secondname= document.getElementById('secondname').value;
    const course = document.getElementById('course').value;
    var index = document.getElementById('index');

     names.push(secondname);

     if (course == "Computer Science") {
        index = "PU/" + "CS/" + year + "/" + "00" + names.indexOf(secondname);
     }else if(course == "Business Information Technology"){
        index = "PU/" + "BIT/" + year + "/" + "00" + names.indexOf(secondname);
     }else{
        index = "PU/" + "BA/" + year + "/" + "00" + names.indexOf(secondname);
     }
     

    // Create a new table row (tr)
    const newRow = document.createElement('tr');

    // Create the first table data (td) and set its content
    const cell1 = document.createElement('td');
    cell1.textContent = firstname;

    // Create the second table data (td) and set its content
    const cell2 = document.createElement('td');
    cell2.textContent = secondname;

    //Calculating the email
    if (secondname == "") {
      email = "Invaild";
    }else{
      email = (firstname[0]+secondname).toLowerCase() + "@palm.edu.gh";
    }

    // Create the third table data (td) and set its content
    const cell3 = document.createElement('td');
    cell3.textContent = course;

    // Create the third table data (td) and set its content
    const cell4 = document.createElement('td');
    cell4.textContent = email;

    //Assigning the cell an index number
    const cell5 = document.createElement('td');
    cell5.textContent = index; 


    // Append the td elements to the tr (row)
    newRow.appendChild(cell1);
    newRow.appendChild(cell2);
    newRow.appendChild(cell3);
    newRow.appendChild(cell4);
    newRow.appendChild(cell5);

    // Append the new row to the table
    document.getElementById('myTable').appendChild(newRow);

    document.getElementById('myForm').reset();
    console.log(names)
    }

    function save() {
      
    }



function sortTable() {
    // Get the table and its rows (excluding the first row which is the header)
    const table = document.getElementById('myTable');
    const rows = Array.from(table.querySelectorAll('tr:not(:first-child)')); // Get all rows except header
    
    // Sort rows based on the text content of the first cell (td) of each row
    rows.sort((a, b) => {
      const textA = a.querySelector('td').textContent.toLowerCase(); // First td of row 'a'
      const textB = b.querySelector('td').textContent.toLowerCase(); // First td of row 'b'
      
      return textA.localeCompare(textB); // Compare alphabetically
    });

    // Re-append the sorted rows to the table
    rows.forEach(rows => table.appendChild(rows));
  }
