<<<<<<< HEAD
import { useLocation, useNavigate } from 'react-router-dom';
import StatusBlock from '../components/StatusBlock.jsx';

export default function NotFoundPage() {
  const location = useLocation();
  const navigate = useNavigate();

=======
import StatusBlock from '../components/StatusBlock.jsx';

export default function NotFoundPage() {
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
  return (
    <section className="page-shell">
      <StatusBlock
        title="Страница не найдена"
<<<<<<< HEAD
        text={`Путь "${location.pathname}" не совпал ни с одним маршрутом.`}
        buttonText="На главную"
        onClick={() => navigate('/')}
      />
    </section>
  );
}
=======
        text="Похоже, такого адреса нет в MovieBox."
        buttonText="На главную"
        onClick={() => {
        }}
      />
    </section>
  );
}
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
