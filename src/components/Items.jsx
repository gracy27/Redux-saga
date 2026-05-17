import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchItemsRequest,
  fetchItemDetailRequest,
} from '../store/slices/itemsSlice'

export function ItemsList() {
  const dispatch = useDispatch()
  const { list, loading, error, detail, detailLoading } = useSelector(
    (state) => state.items
  )

  useEffect(() => {
    dispatch(fetchItemsRequest())
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div>

      {/* LIST */}
      <ul>
        {list.map((item) => (
          <li
            key={item.id}
            onClick={() => dispatch(fetchItemDetailRequest(item.id))}
            style={{ cursor: 'pointer' }}
          >
            {item.title}
          </li>
        ))}
      </ul>

      {/* DETAIL */}
      {detailLoading && <p>Loading detail...</p>}
      {detail && (
        <div>
          <h2>{detail.title}</h2>
          <p>{detail.body}</p>
        </div>
      )}

    </div>
  )
}
