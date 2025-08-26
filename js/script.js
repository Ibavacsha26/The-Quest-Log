// Show custom category input only when 'Other' is selected
const categorySelect = document.getElementById('category-select');
const customCategory = document.getElementById('custom-category');

function toggleCustomCategory() {
    if (categorySelect.value === 'other') {
        customCategory.style.display = 'inline-block';
    } else {
        customCategory.style.display = 'none';
    }
}

categorySelect.addEventListener('change', toggleCustomCategory);

toggleCustomCategory(); // Initial check on page load
    