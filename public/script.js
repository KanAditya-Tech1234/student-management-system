const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const type = document.querySelector(
            "input[name='searchType']:checked"
        ).value;

        const value = document.getElementById("searchValue").value.trim();

        const result = document.getElementById("result");

        if (value === "") {

            result.innerHTML = "<h3>Please enter a value.</h3>";
            return;

        }

        if (type === "age" && isNaN(value)) {

            result.innerHTML = "<h3>Please enter a valid age.</h3>";
            return;

        }

        try {

            const response = await fetch(
                `/student/search?type=${type}&value=${encodeURIComponent(value)}`
            );

            if (!response.ok) {

                throw new Error("Server Error");

            }

            const students = await response.json();

            if (students.length === 0) {

                result.innerHTML = "<h3>No Student Found</h3>";
                return;

            }

            let html = `
                <table>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
            `;

            students.forEach(student => {

                html += `
                    <tr>
                        <td>${student.name}</td>
                        <td>${student.age}</td>
                        <td>${student.email}</td>
                        <td>${student.phone}</td>
                    </tr>
                `;

            });

            html += "</table>";

            result.innerHTML = html;

        } catch (error) {

            result.innerHTML = "<h3>Something went wrong. Please try again.</h3>";
            console.error(error);

        }

    });

}