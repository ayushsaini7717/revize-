document.addEventListener('DOMContentLoaded', () => {

    const theUmbrella = document.getElementById('umbrellaImage');
    const theLogo = document.getElementById('uploadedLogo');
    const colorPicker = document.getElementById('colorSwatches');
    const uploadButton = document.getElementById('uploadButton');
    const fileInput = document.getElementById('logoFileInput');
    const fileStatusBox = document.getElementById('fileStatusBox');
    const fileNameDisplay = document.getElementById('fileNameDisplay');
    const removeFileButton = document.getElementById('removeFileButton');

    const mainLoader = document.getElementById('mainLoader');
    const mainLoaderIcon = document.getElementById('mainLoaderIcon');
    const fileStatusIcon = document.getElementById('fileStatusIcon');
    
    const STATIC_FILE_ICON = 'assets/upload_icon.svg'; 
    const SPINNING_LOADER = 'assets/loader_icon.svg'; 

    const REPROCESS_TIME_MS = 2000; // 2 seconds when changing color with logo
    const INITIAL_LOAD_TIME_MS = 5000; // 5 seconds for first logo upload
    const FADE_TIME_MS = 300; // Time for opacity 

    const UMBRELLA_IMAGES = {
        blue: 'assets/Blue umbrella.png',
        pink: 'assets/Pink umbrella.png',
        yellow: 'assets/Yellow umbrella.png'
    };

    const THEME_COLORS = {
        blue: { 
            main: 'rgb(82,175,237)', 
            light: 'rgba(82, 175, 237, 0.2)', 
            bg: 'rgb(207,221,230)' 
        },
        pink: { 
            main: 'rgb(234,82,237)', 
            light: 'rgba(234, 82, 237, 0.2)', 
            bg: 'rgb(224,207,230)' 
        },
        yellow: { 
            main: '#F4C430', 
            light: 'rgba(244, 196, 48, 0.2)', 
            bg: 'rgb(230,228,207)' 
        }
    };


    function updateTheme(color) {
        const colors = THEME_COLORS[color];
        document.body.style.backgroundColor = colors.bg;
        uploadButton.style.backgroundColor = colors.main; 
        fileStatusBox.style.backgroundColor = colors.light; 
        fileStatusBox.style.borderColor = colors.main;
    }

   
    function naturalSpin(element) {
        let angle = 0;
        
        function spinCycle() {
            element.animate([ { transform: `rotate(${angle}deg)` }, { transform: `rotate(${angle + 350}deg)` } ],
                { duration: 2000, easing: "cubic-bezier(0.2, 0.8, 0.4, 1)", fill: "forwards" }
            );
            angle += 350;

            setTimeout(() => {
                element.animate([ { transform: `rotate(${angle}deg)` }, { transform: `rotate(${angle + 40}deg)` } ],
                    { duration: 900, easing: "cubic-bezier(0.5, 0.05, 1, 0.5)", fill: "forwards" }
                );
                angle += 40;
            }, 650);

            setTimeout(spinCycle, 1800);
        }

        if (!element.classList.contains('spinning')) {
             element.classList.add('spinning');
             spinCycle();
        }
    }
    colorPicker.addEventListener('click', (event) => {
        const swatch = event.target.closest('.color-swatch');
        if (!swatch) return;

        const newColor = swatch.dataset.color;
        const logoIsApplied = theLogo.src && theLogo.src.length > 0;
        theUmbrella.style.opacity = 0; 
        let processingDelay = FADE_TIME_MS; 

        if (logoIsApplied) {
            theLogo.style.opacity = 0;
            mainLoader.classList.remove('hidden'); 
            naturalSpin(mainLoaderIcon);
            processingDelay = REPROCESS_TIME_MS; 
        }

        setTimeout(() => {
            theUmbrella.src = UMBRELLA_IMAGES[newColor];
            updateTheme(newColor); 
            
            document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
            swatch.classList.add('selected');
            mainLoader.classList.add('hidden');
            theUmbrella.style.opacity = 1; 
            if (logoIsApplied) {
                theLogo.style.opacity = 1;
            }

        }, processingDelay); 
    });


    uploadButton.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        theUmbrella.style.opacity = 0; 
        theLogo.style.opacity = 0; 

        setTimeout(() => {
            mainLoader.classList.remove('hidden');
            theUmbrella.classList.add('hidden');
            theLogo.classList.add('hidden');
            naturalSpin(mainLoaderIcon);
            fileStatusBox.classList.remove('hidden');
            uploadButton.classList.add('hidden');
            
            fileStatusIcon.src = SPINNING_LOADER; 
            fileStatusIcon.classList.add('spin-active'); 
            fileNameDisplay.textContent = 'Processing...'; 

            reader.onload = (e) => {
                setTimeout(() => {
                    theLogo.src = e.target.result;
                    mainLoader.classList.add('hidden');
                    theUmbrella.classList.remove('hidden');
                    theLogo.classList.remove('hidden');
                    theUmbrella.style.opacity = 1; 
                    theLogo.style.opacity = 1; 
                    fileStatusIcon.src = STATIC_FILE_ICON; 
                    fileStatusIcon.classList.remove('spin-active'); 
                    fileNameDisplay.textContent = file.name; 

                }, INITIAL_LOAD_TIME_MS); 
            };
            reader.readAsDataURL(file);

        }, FADE_TIME_MS); 
    });


    removeFileButton.addEventListener('click', () => {
        fileInput.value = ""; 
        
        theLogo.style.opacity = 0; 

        setTimeout(() => {
            theLogo.src = '';
            theLogo.classList.add('hidden');
            fileStatusBox.classList.add('hidden');
            uploadButton.classList.remove('hidden');
            fileStatusIcon.src = SPINNING_LOADER; 
            fileNameDisplay.textContent = '';
        }, FADE_TIME_MS);
    });


    updateTheme('blue'); 
    document.querySelector('.color-swatch[data-color="blue"]').classList.add('selected');
    theUmbrella.style.opacity = 1; 
    theLogo.style.opacity = 0;
    fileStatusIcon.src = SPINNING_LOADER; 
});