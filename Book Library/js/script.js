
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
        placeholder: "Select Author",
        width: '100%'
    });

    $('.select2-multiple').select2({
        minimumResultsForSearch: Infinity,
        placeholder: "Select Distributors",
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

const table = $('#libraryTable').DataTable({
    responsive: true,
    info: false,
    ordering: false,
    paging: false,
    language: { emptyTable: "" }
});
let count = 1;
const libraryForm = document.getElementById('libraryForm');
const warningAlert = document.getElementById('warningAlert');
const alertOkBtn = document.getElementById('alertOkBtn');
libraryForm.addEventListener('submit', function (e) {
    e.preventDefault();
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
    table.row.add([
        count++,
        bookName,
        author,
        type,
        distributors,
        price,
        publishedDate,
        '<i class="delete-btn fa-regular fa-trash-can">'
    ]).draw(false);

    if (table.rows().count() >= 2) {
        warningAlert.classList.remove('d-none');
        return;
    }


    this.reset();
    authorSelect.value = "";
    authorSelect.dispatchEvent(new Event('change'));
    distributorSelect.value = "";
    distributorSelect.dispatchEvent(new Event('change'));
    document.querySelector('#publishedDateWrapper').classList.add('d-none');

});
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn")) {
        e.target.closest("tr").remove();
    }
});
alertOkBtn.addEventListener('click', function () {
    warningAlert.classList.add('d-none');
});













