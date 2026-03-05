/**
 * @fileoverview BottomNavBar — Mobile bottom navigation (5 items)
 *
 * Fixed bottom bar, visible only below md breakpoint.
 * Active item uses --primary color. Height ~60px.
 * Background --card with top border.
 */

import { Home, MapPin, Briefcase, Tag, ClipboardCheck } from 'lucide-react';

import { useNavigate } from '@donotdev/ui';
import { useLocation } from '@donotdev/ui';

const NAV_ITEMS = [
  { label: 'Accueil', icon: Home, path: '/', auth: false },
  { label: 'Quartiers', icon: MapPin, path: '/quartiers', auth: false },
  { label: 'Services', icon: Briefcase, path: '/services', auth: false },
  { label: 'Bons Plans', icon: Tag, path: '/bons-plans', auth: false },
  { label: 'Mon Plan', icon: ClipboardCheck, path: '/mon-plan', auth: true },
] as const;

export function BottomNavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.auth) {
      // In a real app, check auth state and redirect to /login if needed
      navigate(item.path);
    } else {
      navigate(item.path);
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        insetInlineStart: 0,
        insetInlineEnd: 0,
        height: '60px',
        backgroundColor: 'var(--card)',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        zIndex: 50,
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
      className="bottom-nav-bar"
    >
      <style>{`
        @media (min-width: 768px) {
          .bottom-nav-bar { display: none !important; }
        }
      `}</style>
      {NAV_ITEMS.map((item) => {
        const IconComponent = item.icon;
        const active = isActive(item.path);
        return (
          <button
            key={item.path}
            onClick={() => handleNavClick(item)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px 12px',
              color: active ? 'var(--primary)' : 'var(--muted-foreground)',
              transition: 'color 0.2s ease',
            }}
          >
            <IconComponent size={20} />
            <span
              style={{
                fontSize: '10px',
                fontWeight: active ? 600 : 400,
                lineHeight: 1,
              }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
