// مكان واحد نحتفظ فيه بنسخة Lenis عشان أي مكوّن يقدر يوقف التمرير (زي المودال)
let instance = null;

export const setLenis = (lenis) => {
  instance = lenis;
};

export const getLenis = () => instance;
