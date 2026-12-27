const TOAST_DURATION_MS = 2600;

class ToastStore {
	message = $state('');
	visible = $state(false);
	timer: ReturnType<typeof setTimeout> | undefined;

	show(message: string): void {
		this.message = message;
		this.visible = true;
		clearTimeout(this.timer);
		this.timer = setTimeout(() => {
			this.visible = false;
		}, TOAST_DURATION_MS);
	}
}

export const toast = new ToastStore();
