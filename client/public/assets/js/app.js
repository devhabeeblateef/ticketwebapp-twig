(() => {
  const SESSION_KEY = 'ticketapp_session';
  const TICKETS_KEY = 'ticketapp_tickets';

  /* --- small utilities --- */
  function el(q){return document.querySelector(q)}
  function els(q){return Array.from(document.querySelectorAll(q))}
  function toast(msg, type='info'){ // minimal toast
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    Object.assign(t.style,{position:'fixed',right:'20px',bottom:'20px',background:'#111',color:'#fff',padding:'10px 14px',borderRadius:'8px',zIndex:9999});
    document.body.appendChild(t);
    setTimeout(()=>t.remove(),3500);
  }

  /* --- route guard for protected pages --- */
  function checkAuthGuard(){
    const protectedPaths = ['/dashboard','/tickets'];
    const p = location.pathname;
    if(protectedPaths.includes(p) && !localStorage.getItem(SESSION_KEY)){
      toast('Your session has expired — please log in again.');
      location.href = '/auth/login';
    }
  }
  checkAuthGuard();

  /* --- simple nav toggle --- */
  const navToggle = el('#nav-toggle');
  if(navToggle){
    navToggle.addEventListener('click', ()=> {
      const nav = el('.main-nav');
      if(nav) nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  /* --- login/signup handlers --- */
  const loginForm = el('#login-form');
  if(loginForm){
    loginForm.addEventListener('submit', (e)=> {
      e.preventDefault();
      const email = el('#login-email').value.trim();
      const pw = el('#login-password').value;
      // simple validation
      let ok = true;
      if(!email){setError('login-email','Email required'); ok=false}else clearError('login-email');
      if(!pw || pw.length < 6){setError('login-password','Password must be 6+ chars'); ok=false}else clearError('login-password');
      if(!ok) return;
      // simulate verify user (we accept any credentials but must match saved user)
      const users = getUsers();
      const found = users.find(u => u.email === email && u.password === pw);
      if(!found){
        toast('Invalid credentials.'); return;
      }
      const token = 'mock-token-'+Date.now();
      localStorage.setItem(SESSION_KEY, JSON.stringify({token, email}));
      toast('Login successful');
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
      if(users.some(u=>u.email===email)){toast('Account exists. Please login.'); return;}
      users.push({name,email,password:pw});
      localStorage.setItem('ticketapp_users', JSON.stringify(users));
      toast('Account created. You can login now.');
      setTimeout(()=>location.href='/auth/login',800);
    });
  }

  function getUsers(){ try{ return JSON.parse(localStorage.getItem('ticketapp_users')||'[]') }catch(e){return []} }

  const logoutBtns = els('#logout-btn, #logout-btn-2');
  logoutBtns.forEach(b=>{
    b && b.addEventListener('click', ()=>{
      localStorage.removeItem(SESSION_KEY);
      toast('Logged out');
      location.href = '/landing';
    });
  });

  /* --- Tickets CRUD functions (localStorage) --- */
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
        list.innerHTML = '<div class="card">No tickets yet</div>';
        updateStats();
        return;
      }
      tickets.forEach(t=>{
        const card = document.createElement('div');
        card.className = 'card ticket-card';
        card.innerHTML = `
          <div>
            <h4>${escapeHtml(t.title)}</h4>
            <p class="muted">${escapeHtml(t.description || '')}</p>
            <div style="margin-top:8px;">
              <span class="status-tag status-${t.status}">${t.status}</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button data-edit="${t.id}" class="btn btn-small">Edit</button>
            <button data-delete="${t.id}" class="btn btn-ghost">Delete</button>
          </div>
        `;
        list.appendChild(card);
      });
      // wire buttons
      els('[data-edit]').forEach(b=>b.addEventListener('click', e=>{
        const id = e.target.getAttribute('data-edit');
        startEdit(id);
      }));
      els('[data-delete]').forEach(b=>b.addEventListener('click', e=>{
        const id = e.target.getAttribute('data-delete');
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
      // validation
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
          toast('Ticket updated');
        } else { toast('Failed to update ticket. Please retry.'); }
      } else {
        const id = 't_'+Date.now();
        tickets.unshift({id,title,status,description:desc});
        saveTickets(tickets);
        toast('Ticket created');
      }
      formPanel.classList.add('hidden');
      renderTickets();
    });

    function startEdit(id){
      const tickets = loadTickets();
      const t = tickets.find(x=>x.id===id);
      if(!t){ toast('Failed to load ticket for edit.'); return; }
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
            toast('Ticket deleted');
            renderTickets();
          }
        });
      } else {
        // Fallback if modal system not loaded
        if (confirm('Delete this ticket? This action cannot be undone.')) {
          let tickets = loadTickets();
          tickets = tickets.filter(t => t.id !== id);
          saveTickets(tickets);
          toast('Ticket deleted');
          renderTickets();
        }
      }
    }

    renderTickets();
  }

  // small helpers
  function setError(id,msg){ const elerr = document.querySelector(`.error[data-for="${id}"]`); if(elerr) elerr.textContent = msg; }
  function clearError(id){ const elerr = document.querySelector(`.error[data-for="${id}"]`); if(elerr) elerr.textContent = ''; }
  function escapeHtml(s){ return s ? s.replace(/[&<>"']/g, (m)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])) : ''; }
})();

document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('confirm-modal');
    const confirmYes = document.getElementById('confirm-yes');
    const confirmNo = document.getElementById('confirm-no');
    const newTicketBtn = document.getElementById('new-ticket-btn'); // Get the new ticket button
    const cancelTicketBtn = document.getElementById('cancel-ticket'); // Get the cancel button
    const ticketFormPanel = document.getElementById('ticket-form-panel'); // Get the form panel
    let currentCallback = null;
    
    const showTicketForm = () => {
        ticketFormPanel.classList.remove('hidden');
        // Add logic here to focus on the first input if needed
    };

    const hideTicketForm = () => {
        ticketFormPanel.classList.add('hidden');
        document.getElementById('ticket-form').reset(); // Clear form on cancel/hide
        document.getElementById('form-title').textContent = 'Create Ticket'; // Reset title
    };

    if (newTicketBtn) {
        newTicketBtn.addEventListener('click', showTicketForm);
    }
    if (cancelTicketBtn) {
        cancelTicketBtn.addEventListener('click', hideTicketForm);
    }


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
        if (currentCallback) {
            currentCallback(true);
        }
        hideConfirmModal();
    });

    confirmNo.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        hideConfirmModal();
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            hideConfirmModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            hideConfirmModal();
        }
    });

    window.showConfirmModal = showConfirmModal;
});