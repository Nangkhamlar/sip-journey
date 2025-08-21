$(document).ready(function () {
    $('.js-fieldType-placeholder-single').select2({
        placeholder: "Choose your item",
        allowClear: false,
        width: '100%'
    });
});

$(document).ready(function () {
    $('[data-provide="datepicker"]').datepicker({
        format: 'dd/mm/yyyy',
        autoclose: true,

    });
});
$('.datepicker').datepicker({
    format: 'dd/mm/yyyy',
    autoclose: true,
    todayHighlight: true,
    container: 'body' 
});


$(window).on('load', function () {
    setTimeout(function () {
        $('#loading').fadeOut();
        $('body').removeClass('loading');
    }, 1000);
});


// for validation boostrap5
(function () {
    'use strict'
    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    var forms = document.querySelectorAll('.needs-validation')

    // Loop over them and prevent submission
    Array.prototype.slice.call(forms)
        .forEach(function (form) {
            form.addEventListener('submit', function (event) {
                if (!form.checkValidity()) {
                    event.preventDefault()
                    event.stopPropagation()
                }
                form.classList.add('was-validated')
            }, false)
        })
})()

//for tabmenu
const tabScroll = document.getElementById("tabScroll");
const tabButtons = tabScroll.getElementsByClassName("tab-button");
const tabContents = document.getElementById("tabContents");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function activateTab(id) {
    lastActiveTabId = id; // Save current active tab
    document.querySelectorAll(".tab-content-section").forEach(sec => sec.classList.remove("active"));
    document.querySelector(`#${id}`)?.classList.add("active");
    document.querySelectorAll(".tab-button").forEach(btn => btn.classList.remove("active"));
    [...tabButtons].find(btn => btn.dataset.target === id)?.classList.add("active");
}

// Scroll next/prev
prevBtn.onclick = () => tabScroll.scrollBy({ left: -200, behavior: "smooth" });
nextBtn.onclick = () => tabScroll.scrollBy({ left: 200, behavior: "smooth" });

//arrow visibility
function updateNavVisibility() {
    prevBtn.classList.toggle("hidden", tabScroll.scrollLeft <= 0);
    nextBtn.classList.toggle("hidden", tabScroll.scrollLeft + tabScroll.clientWidth >= tabScroll.scrollWidth);
}

tabScroll.addEventListener("scroll", updateNavVisibility);
window.addEventListener("resize", updateNavVisibility);

// Tab click handler
tabScroll.addEventListener("click", (e) => {
    if (e.target.classList.contains("tab-button")) {
        activateTab(e.target.dataset.target);
    }
});
// Initial load
let lastActiveTabId = "setting";
window.addEventListener("DOMContentLoaded", () => {
    activateTab("setting");
    updateNavVisibility();
});




// For model box validation
document.getElementById("menuForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent actual form submission

    const form = this;
    const nameInput = document.getElementById("newTabName");
    const name = nameInput.value.trim();

    // Trigger Bootstrap validation
    form.classList.add("was-validated");

    if (!form.checkValidity()) {
        return; // Stop if the form is invalid
    }

    const id = name.toLowerCase().replace(/\s+/g, "-");

    // Check if tab already exists
    if (document.querySelector(`.tab-button[data-target="${id}"]`)) {
        alert("Tab already exists!");
        return;
    }

    // Create tab button
    const newBtn = document.createElement("button");
    newBtn.className = "tab-button active";
    newBtn.textContent = name;
    newBtn.dataset.target = id;

    // Remove active state from others
    document.querySelectorAll(".tab-button").forEach(btn => btn.classList.remove("active"));
    tabScroll.appendChild(newBtn);

    // Create content section
    const newContent = document.createElement("div");
    newContent.className = "tab-content-section main-content active";
    newContent.id = id;
    newContent.textContent = `Content for ${name}`;

    // Hide others
    document.querySelectorAll(".tab-content-section").forEach(sec => sec.classList.remove("active"));
    tabContents.appendChild(newContent);

    // Activate tab
    activateTab(id);
    lastActiveTabId = id;

    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById("tabModal"));
    modal.hide();

    // Reset form
    form.reset();
    form.classList.remove("was-validated");

    setTimeout(updateNavVisibility, 100);
});



// for modal B0x
   
      $(document).ready(function () {
            let optionCount = 1;
            function resetModalForm() {
                $('#featureForm')[0].reset();
                $('#featureForm').removeClass('was-validated');
                $('#fieldType').val('').trigger('change');
                $('.default-value').show();
                $('#valueInputWrapper').empty();
                $('#multipleOptionsContainer').empty();
                $('#addCheckboxOption').hide();
                optionCount = 1;
            }

            $('#showSettingFormBtn').on('click', function () {
                $('#settingInitialContent').hide();
                $('#settingFeatureForm').show();
            });


            $('#showNotificationFormBtn').on('click', function () {
                $('#notificationIntialContent').hide();
                $('#notificationFeatureForm').show();
            });
            $('#showReportingFormBtn').on('click', function () {
                $('#reportingIntialContent').hide();
                $('#reportingFeatureForm').show();
            });

            function addCheckboxOption() {
                const mutipleOption = `
                <div class="option-block" data-index="${optionCount}">
                    <strong>Option ${optionCount}</strong>
                    ${optionCount > 1 ? `
                        <div class="text-start">
                            <button type="button" class="btn btn-sm btn-danger deleteOption">Delete</button>
                        </div>
                    ` : ''}
                    <div class="form-group mb-3 mt-2">
                        <label>Key-name<span class="star">*</span></label>
                        <input type="text" class="form-control option-key" required>
                        <div class="invalid-feedback">Please enter your keyname.</div>
                    </div>
                    <div class="form-group mb-3">
                        <label>Label<span class="star">*</span></label>
                        <input type="text" class="form-control option-label" required>
                        <div class="invalid-feedback">Please enter your label.</div>

                    </div>
                    <div class="form-group mb-3">
                        <label>Value<span class="star">*</span></label><br>
                        <input type="checkbox" class="option-value">
                    </div>
                </div>`;
                $('#multipleOptionsContainer').append(mutipleOption);
                optionCount++;
            }
            $('#fieldType').on('change', function () {
                const selected = $(this).val();
                let inputField = '';
                $('.default-value').toggle(!selected);
                $('#valueInputWrapper').empty();
                $('#multipleOptionsContainer').empty();
                $('#addCheckboxOption').hide();

                if (selected === 'singleCheckbox') {
                    inputField = `
            <label for="fieldValue">Value</label><br>
            <input type="checkbox" id="fieldValue" name="fieldValue">
        `;
                } else if (selected === 'text' || selected === 'password' || selected === 'date') {
                    inputField = `
            <label for="fieldValue">Value <span class="star">*</span></label>
            <input type="${selected}" 
                   class="form-control" 
                   id="fieldValue" 
                   name="fieldValue"
                   required
                   autocomplete="off">
            <div class="invalid-feedback">Please enter your value.</div>
        `;
                } else if (selected === 'multipleCheckbox') {
                    $('#addCheckboxOption').show();
                    addCheckboxOption();
                }

                $('#valueInputWrapper').html(inputField);
            });


            $('#addCheckboxOption').on('click', addCheckboxOption);

            $('#multipleOptionsContainer').on('click', '.deleteOption', function () {
                $(this).closest('.option-block').remove();
            });
            $('#featureModal').on('show.bs.modal', resetModalForm);
            $('#featureForm').on('submit', function (e) {
                e.preventDefault();

                const form = this;
                form.classList.add("was-validated");

                if (!form.checkValidity()) {
                    return; // Stop if the form is invalid
                }

                const type = $('#fieldType').val();
                const label = $('#featureLabel').val().trim();
                const key = $('#keyName').val().trim();
                let valueField = '';

                if (type === 'singleCheckbox') {
                    const checked = $('#fieldValue').is(':checked');
                    valueField = `<input type="checkbox" class="form-check-input" ${checked ? 'checked' : ''}>`;
                } else if (type === 'multipleCheckbox') {
                    valueField = '<div class="d-flex flex-wrap gap-3">';
                    $('#multipleOptionsContainer .option-block').each(function () {
                        const labelText = $(this).find('.option-label').val();
                        const checked = $(this).find('.option-value').is(':checked');
                        valueField += `
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" ${checked ? 'checked' : ''}>
                    <label class="form-check-label">${labelText}</label>
                </div>`;
                    });
                    valueField += '</div>';
                } else {
                    const inputVal = $('#fieldValue').val();
                    valueField = `<input type="${type}" class="form-control" value="${inputVal}">`;
                }

                const activeTabId = $('.tab-content-section.active').attr('id');
                const featureContainer = $(`#featureList-${activeTabId}`);

                featureContainer.append(`
        <div class="card mb-3">
            <div class="card-body">
                <label class="form-label">${label}</label>
                ${valueField}
            </div>
        </div>
    `);

                $('#featureModal').modal('hide');
            });
        });



