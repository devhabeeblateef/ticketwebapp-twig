(() => {
  const SESSION_KEY = 'ticketapp_session';
  const TICKETS_KEY = 'ticketapp_tickets';

  function el(q){return document.querySelector(q)}
  function els(q){return Array.from(document.querySelectorAll(q))}
  function toast(msg, type='info'){
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;

    const colors = {
      info: '#333',
      success: '#2e7d32',
      error: '#c62828',
      warning: '#f9a825'
    };

    Object.assign(t.style,{
      position:'fixed',
      right:'20px',
      bottom:'20px',
      background: colors[type] || colors.info,
      color:'#fff',
      padding:'10px 14px',
      borderRadius:'8px',
      zIndex:9999,
      boxShadow:'0 2px 6px rgba(0,0,0,0.3)',
      transition:'opacity 0.3s ease'
    });

    document.body.appendChild(t);
    setTimeout(()=>t.style.opacity='0',3000);
    setTimeout(()=>t.remove(),3500);
  }

  function checkAuthGuard(){
    const protectedPaths = ['/dashboard','/tickets'];
    const p = location.pathname;
    if(protectedPaths.includes(p) && !localStorage.getItem(SESSION_KEY)){
      toast('Your session has expired — please log in again.','error');
      location.href = '/auth/login';
    }
  }
  checkAuthGuard();

  document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    
    if(navToggle && mobileNav){
      navToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        
        this.setAttribute('aria-expanded', !isExpanded);
        mobileNav.classList.toggle('hidden');
        
        if (!mobileNav.classList.contains('hidden')) {
          document.addEventListener('click', function closeMenu(e) {
            if (!navToggle.contains(e.target) && !mobileNav.contains(e.target)) {
              mobileNav.classList.add('hidden');
              navToggle.setAttribute('aria-expanded', 'false');
              document.removeEventListener('click', closeMenu);
            }
          });
        }
      });
    }
  });

  const loginForm = el('#login-form');
  if(loginForm){
    loginForm.addEventListener('submit', (e)=> {
      e.preventDefault();
      const email = el('#login-email').value.trim();
      const pw = el('#login-password').value;
      let ok = true;
      if(!email){setError('login-email','Email required'); ok=false}else clearError('login-email');
      if(!pw || pw.length < 6){setError('login-password','Password must be 6+ chars'); ok=false}else clearError('login-password');
      if(!ok) return;

      const users = getUsers();
      const found = users.find(u => u.email === email && u.password === pw);
      if(!found){
        toast('Invalid credentials.','error');
        return;
      }
      const token = 'mock-token-'+Date.now();
      localStorage.setItem(SESSION_KEY, JSON.stringify({token, email}));
      toast('Login successful','success');
      location.href = '/dashboard';
    });
  }

  const signupForm = el('#signup-form');
  if(signupForm){
    signupForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = el('#signup-name').value.trim();
      const email = el('#signup-email').value.trim();
      const pw = el('#signup-password').value;
      let ok = true;
      if(!name){setError('signup-name','Name required'); ok=false}else clearError('signup-name');
      if(!email){setError('signup-email','Email required'); ok=false}else clearError('signup-email');
      if(!pw || pw.length < 6){setError('signup-password','Password must be 6+ chars'); ok=false}else clearError('signup-password');
      if(!ok) return;

      const users = getUsers();
      if(users.some(u=>u.email===email)){
        toast('Account exists. Please login.','warning');
        return;
      }
      users.push({name,email,password:pw});
      localStorage.setItem('ticketapp_users', JSON.stringify(users));
      toast('Account created. You can login now.','success');
      setTimeout(()=>location.href='/auth/login',800);
    });
  }

  function getUsers(){ try{ return JSON.parse(localStorage.getItem('ticketapp_users')||'[]') }catch(e){return []} }

  const logoutBtns = els('#logout-btn, #logout-btn-2');
  logoutBtns.forEach(b=>{
    b && b.addEventListener('click', ()=>{
      localStorage.removeItem(SESSION_KEY);
      toast('Logged out','info');
      location.href = '/landing';
    });
  });

  // Local Storage Tickets CRUD
  function loadTickets(){ try{ return JSON.parse(localStorage.getItem(TICKETS_KEY) || '[]') }catch(e){return[]} }
  function saveTickets(arr){ localStorage.setItem(TICKETS_KEY, JSON.stringify(arr)) }

  if(document.location.pathname === '/tickets'){
    const list = el('#tickets-list');
    const newBtn = el('#new-ticket-btn');
    const formPanel = el('#ticket-form-panel');
    const ticketForm = el('#ticket-form');
    const cancelBtn = el('#cancel-ticket');
    const confirmModal = el('#confirm-modal');
    let editingId = null;

    function renderTickets(){
      const tickets = loadTickets();
      list.innerHTML = '';
      if(!tickets.length){
        list.innerHTML = '<div class="p-6 rounded-2xl border border-gray-700/50 bg-gray-900/60 backdrop-blur-md text-center text-gray-500">No tickets yet. Create your first ticket!</div>';
        updateStats();
        return;
      }
      tickets.forEach(t=>{
        const statusColors = {
          'open': 'bg-green-900 text-green-300 border-green-700',
          'in_progress': 'bg-amber-900 text-amber-300 border-amber-700', 
          'closed': 'bg-gray-900 text-gray-300 border-gray-700'
        };
        
        const card = document.createElement('div');
        card.className = 'p-6 rounded-2xl border border-gray-700/50 bg-gray-900/60 backdrop-blur-md shadow-xl shadow-cyan-900/20 hover:shadow-cyan-700/30 transition duration-300 transform hover:-translate-y-1';
        card.innerHTML = `
          <div class="flex justify-between items-start mb-4">
            <div class="flex-1">
              <h4 class="text-xl font-bold text-white mb-2 tracking-wide">${escapeHtml(t.title)}</h4>
              <p class="text-gray-400 text-sm leading-relaxed mb-3">${escapeHtml(t.description || 'No description provided')}</p>
              <div>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[t.status] || statusColors.closed} border">
                  ${t.status.replace('_', ' ')}
                </span>
              </div>
            </div>
            
            <div class="flex space-x-2 ml-4">
              <button data-edit="${t.id}" class="p-2 rounded-full text-cyan-400 hover:text-white 
                                 bg-gray-800/50 hover:bg-cyan-600/30 border border-cyan-800/50 
                                 hover:border-cyan-500 transition duration-200 
                                 shadow-md hover:shadow-lg hover:shadow-cyan-900/40"
                      aria-label="Edit ticket">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                </svg>
              </button>

              <button data-delete="${t.id}" class="p-2 rounded-full text-red-400 hover:text-white 
                                 bg-gray-800/50 hover:bg-red-600/30 border border-red-800/50 
                                 hover:border-red-500 transition duration-200 
                                 shadow-md hover:shadow-lg hover:shadow-red-900/40"
                      aria-label="Delete ticket">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
              </button>
            </div>
          </div>
        `;
        list.appendChild(card);
      });
      
      // Wire up the edit/delete buttons
      els('[data-edit]').forEach(b=>b.addEventListener('click', e=>{
        const id = e.target.closest('[data-edit]').getAttribute('data-edit');
        startEdit(id);
      }));
      els('[data-delete]').forEach(b=>b.addEventListener('click', e=>{
        const id = e.target.closest('[data-delete]').getAttribute('data-delete');
        confirmDelete(id);
      }));
      updateStats();
    }

    function updateStats(){
      const tickets = loadTickets();
      el('#total-tickets').textContent = tickets.length;
      el('#open-tickets').textContent = tickets.filter(t=>t.status==='open').length;
      el('#resolved-tickets').textContent = tickets.filter(t=>t.status==='closed').length;
    }

    newBtn.addEventListener('click', ()=>{
      editingId = null;
      formPanel.classList.remove('hidden');
      el('#form-title').textContent = 'Create Ticket';
      ticketForm.reset();
    });

    cancelBtn.addEventListener('click', ()=> formPanel.classList.add('hidden'));

    ticketForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const title = el('#ticket-title').value.trim();
      const status = el('#ticket-status').value;
      const desc = el('#ticket-desc').value.trim();
      let ok = true;
      if(!title){setError('ticket-title','Title is required'); ok=false}else clearError('ticket-title');
      if(!['open','in_progress','closed'].includes(status)){setError('ticket-status','Pick a valid status'); ok=false}else clearError('ticket-status');
      if(desc.length>1000){setError('ticket-desc','Description too long'); ok=false}else clearError('ticket-desc');
      if(!ok) return;

      const tickets = loadTickets();
      if(editingId){
        const idx = tickets.findIndex(t=>t.id===editingId);
        if(idx>-1){
          tickets[idx].title = title; tickets[idx].status = status; tickets[idx].description = desc;
          saveTickets(tickets);
          toast('Ticket updated','success');
        } else { toast('Failed to update ticket. Please retry.','error'); }
      } else {
        const id = 't_'+Date.now();
        tickets.unshift({id,title,status,description:desc});
        saveTickets(tickets);
        toast('Ticket created','success');
      }
      formPanel.classList.add('hidden');
      renderTickets();
    });

    function startEdit(id){
      const tickets = loadTickets();
      const t = tickets.find(x=>x.id===id);
      if(!t){ toast('Failed to load ticket for edit.','error'); return; }
      editingId = id;
      formPanel.classList.remove('hidden');
      el('#form-title').textContent = 'Edit Ticket';
      el('#ticket-title').value = t.title;
      el('#ticket-status').value = t.status;
      el('#ticket-desc').value = t.description || '';
    }

    function confirmDelete(id){
      if (window.showConfirmModal) {
        window.showConfirmModal('Delete this ticket? This action cannot be undone.', (confirmed) => {
          if (confirmed) {
            let tickets = loadTickets();
            tickets = tickets.filter(t => t.id !== id);
            saveTickets(tickets);
            toast('Ticket deleted','success');
            renderTickets();
          }
        });
      } else {
        if (confirm('Delete this ticket? This action cannot be undone.')) {
          let tickets = loadTickets();
          tickets = tickets.filter(t => t.id !== id);
          saveTickets(tickets);
          toast('Ticket deleted','success');
          renderTickets();
        }
      }
    }

    renderTickets();
  }

  
  if(document.location.pathname === '/dashboard'){
    function updateDashboardStats(){
      const tickets = loadTickets();
      const totalEl = el('#total-tickets');
      const openEl = el('#open-tickets');
      const resolvedEl = el('#resolved-tickets');
      
      if(totalEl) totalEl.textContent = tickets.length;
      if(openEl) openEl.textContent = tickets.filter(t=>t.status==='open').length;
      if(resolvedEl) resolvedEl.textContent = tickets.filter(t=>t.status==='closed').length;
    }
    
    // Load stats on dashboard page
    document.addEventListener('DOMContentLoaded', updateDashboardStats);
  }

  function setError(id,msg){ const elerr = document.querySelector(`.error[data-for="${id}"]`); if(elerr) elerr.textContent = msg; }
  function clearError(id){ const elerr = document.querySelector(`.error[data-for="${id}"]`); if(elerr) elerr.textContent = ''; }
  function escapeHtml(s){ return s ? s.replace(/[&<>"']/g, (m)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])) : ''; }
})();

document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('confirm-modal');
  const confirmYes = document.getElementById('confirm-yes');
  const confirmNo = document.getElementById('confirm-no');
  const newTicketBtn = document.getElementById('new-ticket-btn');
  const cancelTicketBtn = document.getElementById('cancel-ticket');
  const ticketFormPanel = document.getElementById('ticket-form-panel');
  let currentCallback = null;
  
  const showTicketForm = () => {
    ticketFormPanel.classList.remove('hidden');
  };

  const hideTicketForm = () => {
    ticketFormPanel.classList.add('hidden');
    document.getElementById('ticket-form').reset();
    document.getElementById('form-title').textContent = 'Create Ticket';
  };

  if (newTicketBtn) newTicketBtn.addEventListener('click', showTicketForm);
  if (cancelTicketBtn) cancelTicketBtn.addEventListener('click', hideTicketForm);

  function showConfirmModal(message, callback) {
    document.getElementById('confirm-message').textContent = message;
    currentCallback = callback;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function hideConfirmModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    currentCallback = null;
  }

  confirmYes.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    if (currentCallback) currentCallback(true);
    hideConfirmModal();
  });

  confirmNo.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    hideConfirmModal();
  });

  modal.addEventListener('click', function(e) {
    if (e.target === modal) hideConfirmModal();
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) hideConfirmModal();
  });

  window.showConfirmModal = showConfirmModal;
});
