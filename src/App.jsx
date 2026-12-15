// ... existing code ...
  Search,
  Lock,
  LogIn,
  LogOut,
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
// ... existing code ...
  async function handleUpdateProfile(updatedFields) {
    if (supabase) {
      const dbUpdate = {};
      if (updatedFields.fullName !== undefined) dbUpdate.full_name = updatedFields.fullName;
      if (updatedFields.city !== undefined) dbUpdate.city = updatedFields.city;
      if (updatedFields.neighborhood !== undefined)
        dbUpdate.neighborhood = updatedFields.neighborhood;
      if (updatedFields.bio !== undefined) dbUpdate.bio = updatedFields.bio;
      if (updatedFields.isProEnabled !== undefined)
        dbUpdate.is_pro_enabled = updatedFields.isProEnabled;
      if (updatedFields.categories !== undefined) dbUpdate.categories = updatedFields.categories;
      if (updatedFields.catalog !== undefined) dbUpdate.catalog = updatedFields.catalog;

      await supabase.from('profiles').update(dbUpdate).eq('id', currentUser.id);
    }

    setProfilesList((prev) =>
      prev.map((p) => (p.id === currentUser.id ? { ...p, ...updatedFields } : p))
    );
    showToast('Perfil atualizado com sucesso!');
  }

  async function handleLogoutAccount(openLoginAfter = false) {
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.error('Erro ao encerrar sessão:', err);
      }
    }
    setCurrentUserId('client-fernanda');
    setIsGuestPreview(true);
    setShowPostSignupChoice(false);
    setScreen('home');
    if (openLoginAfter) {
      setShowAuthModal(true);
    }
    showToast('Você saiu da conta. Entre ou crie outro cadastro quando quiser.');
  }

  return (
// ... existing code ...
        {isGuestPreview ? (
          <button
            type="button"
            onClick={() => setShowAuthModal(true)}
            className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold flex items-center gap-1 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Cadastrar / Entrar</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-emerald-300 font-bold truncate max-w-[100px]">
              ✓ {currentUser.fullName.split(' ')[0]}
            </span>
            <button
              type="button"
              onClick={() => handleLogoutAccount(true)}
              title="Sair ou trocar de conta"
              className="px-2 py-1 rounded-lg bg-white/10 hover:bg-red-500/80 text-white font-bold flex items-center gap-1 cursor-pointer transition"
            >
              <LogOut className="w-3 h-3" />
              <span>Sair</span>
            </button>
          </div>
        )}
      </div>
// ... existing code ...
          {screen === 'profile' && (
            <ProfileScreen
              user={currentUser}
              platformFeePercent={platformFeePercent}
              onUpdateProfile={handleUpdateProfile}
              onOpenRegister={() => handleLogoutAccount(true)}
              onLogout={() => handleLogoutAccount(false)}
            />
          )}
        </main>
// ... existing code ...
function ProfileScreen({
  user,
  platformFeePercent,
  onUpdateProfile,
  onOpenRegister,
  onLogout,
}) {
  const [fullName, setFullName] = useState(user.fullName || '');
// ... existing code ...
      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-2.5">
        <button
          type="button"
          onClick={onOpenRegister}
          className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Trocar de conta ou criar novo cadastro</span>
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="w-full py-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-extrabold text-red-700 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sair da conta</span>
        </button>
      </div>
    </div>
  );
}
// ... existing code ...
