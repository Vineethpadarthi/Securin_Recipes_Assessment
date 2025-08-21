import * as React from 'react'
import {
  Box,
  Paper,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Rating,
} from '@mui/material'
import { fetchRecipes, searchRecipes } from '../api'
import { Recipe } from '../types'

const PAGE_SIZE_OPTIONS = [5, 10, 25]

type Filters = {
  title?: string
  cuisine?: string
  rating?: string
  total_time?: string
  calories?: string
}

interface Props {
  onRowClick: (recipe: Recipe) => void
}

export default function RecipesTable({ onRowClick }: Props) {
  const [rows, setRows] = React.useState<Recipe[]>([])
  const [page, setPage] = React.useState(0)
  const [limit, setLimit] = React.useState(PAGE_SIZE_OPTIONS[1])
  const [total, setTotal] = React.useState(0)
  const [noData, setNoData] = React.useState(false)
  const [filters, setFilters] = React.useState<Filters>({})

  const load = React.useCallback(async () => {
    try {
      if (Object.values(filters).some(Boolean)) {
        const res = await searchRecipes({
          title: filters.title,
          cuisine: filters.cuisine,
          rating: filters.rating,
          total_time: filters.total_time,
          calories: filters.calories,
        })
        setRows(res.data || [])
        setTotal((res.data || []).length)
        setNoData(!(res.data && res.data.length))
      } else {
        const res = await fetchRecipes(page + 1, limit)
        setRows(res.data || [])
        setTotal(res.total || 0)
        setNoData(!(res.data && res.data.length))
      }
    } catch (e) {
      setRows([])
      setTotal(0)
      setNoData(true)
    }
  }, [filters, page, limit])

  React.useEffect(() => { load() }, [load])

  const handleChangePage = (_: any, newPage: number) => setPage(newPage)
  const handleChangeRowsPerPage = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLimit(parseInt(e.target.value, 10))
    setPage(0)
  }

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value || undefined }))
    setPage(0)
  }

  return (
    <Box component={Paper} sx={{ p: 2 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1, mb: 2 }}>
        <TextField label="Title contains" size="small" value={filters.title || ''} onChange={e => handleFilterChange('title', e.target.value)} />
        <TextField label="Cuisine contains" size="small" value={filters.cuisine || ''} onChange={e => handleFilterChange('cuisine', e.target.value)} />
        <TextField label="Calories (e.g., <=400)" size="small" value={filters.calories || ''} onChange={e => handleFilterChange('calories', e.target.value)} />
        <TextField label="Rating (e.g., >=4.5)" size="small" value={filters.rating || ''} onChange={e => handleFilterChange('rating', e.target.value)} />
        <TextField label="Total Time (e.g., <=120)" size="small" value={filters.total_time || ''} onChange={e => handleFilterChange('total_time', e.target.value)} />
      </Box>

      {noData && (
        <Typography variant="body2" sx={{ mb: 1 }}>No results found. Try adjusting filters.</Typography>
      )}

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ maxWidth: 240 }}>Title</TableCell>
              <TableCell>Cuisine</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Total Time</TableCell>
              <TableCell>Serves</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(r => (
              <TableRow key={r.id} hover sx={{ cursor: 'pointer' }} onClick={() => onRowClick(r)}>
                <TableCell sx={{ maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</TableCell>
                <TableCell>{r.cuisine || '—'}</TableCell>
                <TableCell>
                  {typeof r.rating === 'number' ? <Rating value={r.rating} precision={0.1} readOnly /> : '—'}
                </TableCell>
                <TableCell>{r.total_time ?? '—'}</TableCell>
                <TableCell>{r.serves || '—'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {!Object.values(filters).some(Boolean) && (
        <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={limit}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={PAGE_SIZE_OPTIONS}
        />
      )}
    </Box>
  )
}