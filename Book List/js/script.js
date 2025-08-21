
// form validation
(function () {
    'use strict'
    var forms = document.querySelectorAll('.needs-validation')
    Array.prototype.slice.call(forms)
        .forEach(function (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();

                if (!form.checkValidity()) {
                    event.stopPropagation()
                    form.classList.add('was-validated')
                } else {
                    window.location.href = 'index.html';

                }
            }, false)
        })
})();

window.addEventListener('load', function () {
    setTimeout(function () {
        var loading = document.getElementById('loading');
            loading.style.display = 'none';  
    }, 2000);
});

$(document).ready(function () {
    $('.select2-single').select2({
        minimumResultsForSearch: Infinity,
        placeholder: "Select author",
        width: '100%'
    });

    $('.select2-multiple').select2({
        minimumResultsForSearch: Infinity,
        placeholder: "Select distributors",
        width: '100%'
    });

    $('.datepicker').datepicker({
        format: 'dd-mm-yyyy',
        autoclose: true
    });


    $('#dt-length-0').select2({
        minimumResultsForSearch: Infinity
    });


    $('input[name="secondEdition"]').on('change', function () {
        if ($(this).val() === 'Yes') {
            $('#publishedDateWrapper').removeClass('d-none');
        } else {
            $('#publishedDateWrapper').addClass('d-none');
            $('#publishedDate').val('');
        }
    });




});

     let count = 1;
        let bookCard = [];
        const libraryForm = document.getElementById('libraryForm');
        const warningAlert = document.getElementById('warningAlert');
        const alertOkBtn = document.getElementById('alertOkBtn');
        const totalCount = document.getElementById('totalCount');
        libraryForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const emptyStage = document.querySelector('empty-stage')
            const bookList = document.getElementById('bookList');
            const bookName = document.getElementById('bookName').value.trim();
            const authorSelect = document.getElementById('author');
            const author = authorSelect.options[authorSelect.selectedIndex].text;
            const price = document.getElementById('price').value.trim();
            const typeRadio = document.querySelector('input[name="type"]:checked');
            const type = typeRadio ? typeRadio.value : '';
            const distributorSelect = document.getElementById('distributor');
            const distributors = Array.from(distributorSelect.selectedOptions).map(option => option.text).join(', ');
            const secondEditionRadio = document.querySelector('input[name="secondEdition"]:checked');
            const isSecondEdition = secondEditionRadio ? secondEditionRadio.value : '';
            const publishedDate = isSecondEdition === 'Yes' ? document.getElementById('publishedDate').value.trim() : '-';
            const book = [count++, bookName, author, price, distributors, type, publishedDate];
            bookCard.push(book);
            bookList.innerHTML = '';
            bookCard.forEach(book => {
                bookList.innerHTML += `
            <div class="row bookCard align-items-center shadow-sm ms-1 me-1 mb-3">
                <div class="col-sm-1 col-md-1 text-start">${book[0]}</div>
                <div class="col-sm-1 col-md-2 text-start">${book[1]}</div>
                <div class="col-sm-2 col-md-1 text-start">${book[2]}</div>
                <div class="col-sm-1 col-md-1 text-start">${book[3]}</div>
                <div class="col-sm-4 col-md-4 text-start">${book[4]}</div>
                <div class="col-sm-1 col-md-1 text-start">${book[5]}</div>
                <div class="col-sm-1 col-md-1 text-start">${book[6]}</div>
                <div class="col-sm-1 col-md-1 text-start">
                    <i class="fa-regular delete-btn fa-trash-can"></i>
                </div>  
            </div>
        `;
            });
            updateTotalCount()
            this.reset();
            authorSelect.dispatchEvent(new Event('change'));
            distributorSelect.dispatchEvent(new Event('change'));
            document.querySelector('#publishedDateWrapper').classList.add('d-none');
        });

        document.addEventListener("click", (e) => {
            if (!e.target.classList.contains("delete-btn")) return;
                 const row = e.target.closest(".row");
                 const index = [...row.parentElement.children].indexOf(row);
                 console.log(index);
                 bookCard.splice(index, 1);
                 row.remove();
                 updateTotalCount();
        });

        function updateTotalCount() {
            totalCount.textContent = bookCard.length;
        }

        alertOkBtn.addEventListener('click', function () {
            warningAlert.classList.add('d-none');
        });













