export default {
  beforeMount(el: HTMLElement, binding: any) {
    el.__clickOutside__ = (event: MouseEvent) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
        binding.value(event) // вызываем функцию, переданную в директиву
      }
    }
    document.addEventListener("click", el.__clickOutside__)
  },
  unmounted(el: HTMLElement) {
    document.removeEventListener("click", el.__clickOutside__)
  }
}