import { useForm } from 'react-hook-form';
import styles from './PlayerForm.module.css';

function PlayerForm({ onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onChange' });

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="playerX">Player X name</label>
        <input
          id="playerX"
          className={styles.input}
          {...register('playerX', { required: 'Please enter a name for X' })}
        />
        {errors.playerX && <p className={styles.error}>{errors.playerX.message}</p>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="playerO">Player O name</label>
        <input
          id="playerO"
          className={styles.input}
          {...register('playerO', { required: 'Please enter a name for O' })}
        />
        {errors.playerO && <p className={styles.error}>{errors.playerO.message}</p>}
      </div>

      <button className={styles.button} type="submit">Start Game</button>
    </form>
  );
}

export default PlayerForm;
