import * as React from 'react'
import { Drawer, Box, Typography, Divider, IconButton, Collapse, Table, TableBody, TableCell, TableRow } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import { Recipe } from '../types'


interface Props {
	open: boolean
	onClose: () => void
	recipe?: Recipe | null
}


export default function RecipeDrawer({ open, onClose, recipe }: Props) {
	const [expand, setExpand] = React.useState(false)
	if (!recipe) return null


	return (
		<Drawer anchor="right" open={open} onClose={onClose}>
			<Box sx={{ width: 420, p: 2 }}>
				<Typography variant="h6">{recipe.title}</Typography>
				<Typography variant="subtitle2" color="text.secondary">{recipe.cuisine}</Typography>
				<Divider sx={{ my: 2 }} />

				<Typography variant="subtitle2">Description</Typography>
				<Typography variant="body2" sx={{ mb: 2 }}>{recipe.description || '—'}</Typography>

				<Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
					<Typography variant="subtitle2" sx={{ mr: 1 }}>Total Time:</Typography>
					<Typography variant="body2">{recipe.total_time ?? '—'} mins</Typography>
					<IconButton size="small" onClick={() => setExpand(v => !v)} sx={{ ml: 1 }}>
						{expand ? <ExpandLessIcon /> : <ExpandMoreIcon />}
					</IconButton>
				</Box>
				<Collapse in={expand}>
					<Typography variant="body2">Prep Time: {recipe.prep_time ?? '—'} mins</Typography>
					<Typography variant="body2">Cook Time: {recipe.cook_time ?? '—'} mins</Typography>
				</Collapse>

				<Divider sx={{ my: 2 }} />
				<Typography variant="subtitle2" sx={{ mb: 1 }}>Nutrition</Typography>
				<Table size="small">
					<TableBody>
						{Object.entries({
							Calories: recipe.nutrients?.calories || '—',
							carbohydrateContent: recipe.nutrients?.carbohydrateContent || '—',
							cholesterolContent: recipe.nutrients?.cholesterolContent || '—',
							fiberContent: recipe.nutrients?.fiberContent || '—',
							proteinContent: recipe.nutrients?.proteinContent || '—',
							saturatedFatContent: recipe.nutrients?.saturatedFatContent || '—',
							sodiumContent: recipe.nutrients?.sodiumContent || '—',
							sugarContent: recipe.nutrients?.sugarContent || '—',
							fatContent: recipe.nutrients?.fatContent || '—',
						}).map(([k, v]) => (
							<TableRow key={k}>
								<TableCell sx={{ textTransform: 'capitalize' }}>{k}</TableCell>
								<TableCell align="right">{v}</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</Box>
		</Drawer>
	)
}