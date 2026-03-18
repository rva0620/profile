// ============================================
// 글로벌 상태 및 설정
// ============================================

const config = {
  typing_texts: [
    '소프트웨어 프로세스 심사원 (SP)',
    '소프트웨어 개발자',
    '팀 관리자',
    '기술 리더',
    '소프트웨어 품질 전문가',
    '혁신 기술 대표',
    '영상처리 연구자'
  ],
  typing_speed: 100,        // 글자 입력 속도 (ms)
  typing_delete_speed: 50,  // 글자 삭제 속도 (ms)
  typing_pause: 2000        // 다음 텍스트 전환 대기시간 (ms)
};

let current_typing_index = 0;
let is_typing = true;

// ============================================
// 타이핑 애니메이션
// ============================================

function start_typing_animation() {
  const typing_element = document.getElementById('typing-text');
  let display_text = '';
  let char_index = 0;
  let is_deleting = false;

  function animate() {
    const current_text = config.typing_texts[current_typing_index];

    if (!is_deleting) {
      // 입력 모드
      if (char_index < current_text.length) {
        display_text += current_text[char_index];
        typing_element.textContent = display_text;
        char_index++;
        setTimeout(animate, config.typing_speed);
      } else {
        // 입력 완료, 일시정지 후 삭제 시작
        is_deleting = true;
        setTimeout(animate, config.typing_pause);
      }
    } else {
      // 삭제 모드
      if (display_text.length > 0) {
        display_text = display_text.slice(0, -1);
        typing_element.textContent = display_text;
        setTimeout(animate, config.typing_delete_speed);
      } else {
        // 삭제 완료, 다음 텍스트로 전환
        is_deleting = false;
        current_typing_index = (current_typing_index + 1) % config.typing_texts.length;
        char_index = 0;
        setTimeout(animate, 300);
      }
    }
  }

  animate();
}

// ============================================
// 모바일 메뉴 토글
// ============================================

function init_mobile_menu() {
  const mobile_menu_btn = document.getElementById('mobile-menu-btn');
  const mobile_menu = document.getElementById('mobile-menu');
  const nav_links = mobile_menu.querySelectorAll('a');

  // 햄버거 버튼 클릭 이벤트
  mobile_menu_btn.addEventListener('click', () => {
    mobile_menu.classList.toggle('hidden');
  });

  // 메뉴 링크 클릭 시 메뉴 닫기
  nav_links.forEach(_link => {
    _link.addEventListener('click', () => {
      mobile_menu.classList.add('hidden');
    });
  });
}

// ============================================
// 스크롤 인식 네비게이션
// ============================================

function init_scroll_navigation() {
  const navbar = document.getElementById('navbar');
  const nav_links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // 네비게이션 배경 투명도 조정
    if (window.scrollY > 0) {
      navbar.classList.add('shadow-lg');
    } else {
      navbar.classList.remove('shadow-lg');
    }

    // 현재 섹션에 따라 활성 링크 업데이트
    let current_section = '';

    sections.forEach(_section => {
      const section_top = _section.offsetTop;
      const section_height = _section.clientHeight;

      if (window.scrollY >= section_top - 200) {
        current_section = _section.getAttribute('id');
      }
    });

    // 모든 링크에서 active 클래스 제거
    nav_links.forEach(_link => {
      _link.classList.remove('active');
    });

    // 현재 섹션에 해당하는 링크에 active 클래스 추가
    if (current_section) {
      const active_link = document.querySelector(
        `.nav-link[href="#${current_section}"]`
      );
      if (active_link) {
        active_link.classList.add('active');
      }
    }
  });
}

// ============================================
// IntersectionObserver를 이용한 스크롤 애니메이션
// ============================================

function init_scroll_animation() {
  const fade_in_elements = document.querySelectorAll('.fade-in-element');

  const observer_options = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(_entries => {
    _entries.forEach(_entry => {
      if (_entry.isIntersecting) {
        _entry.target.classList.add('scroll-active');
        // 애니메이션 후 더 이상 관찰하지 않음
        observer.unobserve(_entry.target);
      }
    });
  }, observer_options);

  fade_in_elements.forEach(_element => {
    observer.observe(_element);
  });
}

// ============================================
// 연락 폼 핸들링
// ============================================

function init_contact_form() {
  const contact_form = document.getElementById('contact-form');

  contact_form.addEventListener('submit', async _event => {
    _event.preventDefault();

    const form_data = new FormData(contact_form);
    const data = {
      name: form_data.get('name'),
      email: form_data.get('email'),
      message: form_data.get('message')
    };

    // 폼 제출 로직 (로컬 구현)
    console.log('폼 데이터:', data);

    // 사용자 피드백
    const submit_btn = contact_form.querySelector('button[type="submit"]');
    const original_text = submit_btn.textContent;

    submit_btn.textContent = '메시지 전송 중...';
    submit_btn.disabled = true;

    // 모의 지연 (실제로는 서버 요청)
    setTimeout(() => {
      submit_btn.textContent = '메시지 전송 완료! ✓';
      submit_btn.classList.add('bg-green-600');
      submit_btn.classList.remove('bg-violet-600', 'hover:bg-violet-700');

      // 폼 초기화
      contact_form.reset();

      // 2초 후 원래 상태로 복원
      setTimeout(() => {
        submit_btn.textContent = original_text;
        submit_btn.disabled = false;
        submit_btn.classList.remove('bg-green-600');
        submit_btn.classList.add('bg-indigo-600', 'hover:bg-indigo-700');
      }, 2000);
    }, 500);
  });
}

// ============================================
// 부드러운 스크롤 네비게이션
// ============================================

function init_smooth_scroll() {
  document.querySelectorAll('a[href^="#"]').forEach(_link => {
    _link.addEventListener('click', _event => {
      _event.preventDefault();

      const target_id = _link.getAttribute('href');
      const target_element = document.querySelector(target_id);

      if (target_element) {
        // 네비게이션 높이 고려 (고정 네비게이션)
        const nav_height = document.getElementById('navbar').clientHeight;
        const target_position = target_element.offsetTop - nav_height;

        window.scrollTo({
          top: target_position,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// 초기화 함수
// ============================================

function initialize_page() {
  // 모든 초기화 함수 실행
  start_typing_animation();
  init_mobile_menu();
  init_scroll_navigation();
  init_scroll_animation();
  init_contact_form();
  init_smooth_scroll();

  console.log('페이지 초기화 완료');
}

// ============================================
// DOM 로드 완료 후 실행
// ============================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize_page);
} else {
  initialize_page();
}

// ============================================
// 윈도우 리사이즈 시 적응
// ============================================

window.addEventListener('resize', () => {
  // 필요시 반응형 조정 로직 추가
});
