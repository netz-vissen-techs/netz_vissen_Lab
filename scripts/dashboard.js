
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const mainContent = document.querySelector('.main-content');

// ABRIR E FECHAR SIDEBAR

menuToggle.addEventListener('click', () => {

    if (window.innerWidth > 768) {

        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');

    } else {

        sidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('active');

    }

    updateToggle();

});

// ATUALIZAR ESTADO DO BOTÃO

function updateToggle() {

    const isMobile = window.innerWidth <= 768;

    const isOpen = isMobile
        ? sidebar.classList.contains('open')
        : !sidebar.classList.contains('collapsed');

    menuToggle.setAttribute('aria-expanded', isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-bars"></i>'
        : '<i class="fa-solid fa-bars-staggered"></i>';

}

// FECHAR SIDEBAR NO MOBILE

function hideSidebar() {

    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');

    updateToggle();

}

closeSidebar.addEventListener('click', hideSidebar);

sidebarOverlay.addEventListener('click', hideSidebar);

// NAVEGAÇÃO

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {

    link.addEventListener('click', function () {

        navLinks.forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');

        if (window.innerWidth <= 768) {
            hideSidebar();
        }

    });

});

// COPIAR CÓDIGO

const copyButton = document.getElementById('copyCode');

if (copyButton) {

    copyButton.addEventListener('click', async () => {

        const code = document.querySelector('.code-editor pre').innerText;

        try {

            await navigator.clipboard.writeText(code);

            copyButton.innerHTML =
                '<i class="fa-solid fa-check"></i> Copiado!';

            setTimeout(() => {

                copyButton.innerHTML =
                    '<i class="fa-regular fa-copy"></i> Copiar código';

            }, 2000);

        } catch (error) {

            copyButton.textContent = 'Não foi possível copiar';

        }

    });

}

// ADAPTAR AO REDIMENSIONAR A JANELA

window.addEventListener('resize', () => {

    if (window.innerWidth > 768) {

        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('active');

    } else {

        sidebar.classList.remove('collapsed');
        mainContent.classList.remove('expanded');

    }

    updateToggle();

});

updateToggle();
