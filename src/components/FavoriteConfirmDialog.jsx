import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'

function FavoriteConfirmDialog({ event, onConfirm, onCancel }) {
  return (
    <Dialog open={Boolean(event)} onClose={onCancel} maxWidth="xs" fullWidth>
      <DialogTitle>Убрать из избранного?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          {event ? `Мероприятие «${event.title}» исчезнет со страницы «Избранное».` : ''}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Отмена</Button>
        <Button onClick={onConfirm} variant="contained" color="primary">
          Да, убрать
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default FavoriteConfirmDialog
