const teacherImages = import.meta.glob('../assets/teacher/*.{jpg,png,jpeg}', { eager: true, import: 'default' });
console.log(teacherImages);
