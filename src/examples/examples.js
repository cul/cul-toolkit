document.addEventListener('DOMContentLoaded', function () {

	// bs tooltip fun
	const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');

	tooltipTriggerList.forEach((tooltipTriggerEl) => {
		const tooltip = new bootstrap.Tooltip(tooltipTriggerEl, {
			trigger: 'hover focus'
		});

		tooltipTriggerEl.addEventListener('click', () => {
			tooltip.hide();
		});
	});

	// search source switcher dropdown fun
	const searchSourceDropdown = document.getElementById('searchSourceDropdown');

	if (searchSourceDropdown) {

		const source = document.getElementById('searchSource');
		const query = document.getElementById('searchQuery');
		const dropdownItems = searchSourceDropdown.nextElementSibling.querySelectorAll('.dropdown-item');
		const form = source.closest('form');

		// switch search source
		dropdownItems.forEach((item) => {
			item.addEventListener('click', () => {

				source.value = item.dataset.source;
				query.placeholder = item.dataset.placeholder;

				dropdownItems.forEach((option) => {
					option.classList.remove('active');
				});

				item.classList.add('active');
			});
		});

		// restore defaults on form reset
		form.addEventListener('reset', () => {
			setTimeout(() => {

				const defaultOption = dropdownItems[0];

				source.value = defaultOption.dataset.source;
				query.placeholder = defaultOption.dataset.placeholder;

				dropdownItems.forEach((option) => {
					option.classList.remove('active');
				});

				defaultOption.classList.add('active');

			}, 0);
		});

	}

});
