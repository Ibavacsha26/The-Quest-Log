window.onload = () => {
  document.querySelector('.head').classList.add('scale-in');
};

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
    
// Remove .scale-in after animation ends
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('.scale-in').forEach(function(el) {
    el.addEventListener('animationend', function() {
      el.classList.remove('scale-in');
    });
  });
});