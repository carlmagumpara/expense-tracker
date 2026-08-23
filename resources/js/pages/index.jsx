import { useEffect, useState, useRef } from 'react';
import { useGetExpensesQuery } from '@/redux/services/expenses';
import { useGetMessagesQuery, useCreateMessageMutation } from '@/redux/services/ai';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Formik } from 'formik';
import * as Yup from 'yup';
import moment from 'moment';
  
const categoryStyles = {
  1: 'bg-orange-50 text-orange-700 ring-orange-600/20',
  2: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  3: 'bg-purple-50 text-purple-700 ring-purple-600/20',
  4: 'bg-green-50 text-green-700 ring-green-600/20',
  5: 'bg-red-50 text-red-700 ring-red-600/20',
  6: 'bg-yellow-50 text-yellow-700 ring-yellow-600/20',
  7: 'bg-pink-50 text-pink-700 ring-pink-600/20',
  8: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  9: 'bg-cyan-50 text-cyan-700 ring-cyan-600/20',
  10: 'bg-teal-50 text-teal-700 ring-teal-600/20',
  11: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  12: 'bg-lime-50 text-lime-700 ring-lime-600/20',
  13: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  14: 'bg-violet-50 text-violet-700 ring-violet-600/20',
};

function Chat({ refetchExpenses }) {
  const [createMessage] = useCreateMessageMutation();
  const { data, error, isLoading, isFetching, refetch } = useGetMessagesQuery({});
  const [loader, setLoader] = useState([]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  }, [data]);

  const onSubmit = async (values, { setSubmitting, setErrors, resetForm }) => {
    try {
      setSubmitting(true);
      setLoader([
        { role: 'user', content: values.message },
        { role: 'assistant', content: 'Thinking...' }
      ]);
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth',
      });
      await createMessage(values).unwrap();
    } catch (error) {
      console.log(error);
      if (error.status === 422) {
        setErrors(error.data.errors);
      }
    } finally {
      resetForm();
      setLoader([]);
      await refetchExpenses();
      await refetch();
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="flex h-[600px] min-h-0 w-full flex-col overflow-hidden border-b border-slate-200 lg:border-b-0 lg:border-r">
        <div className="shrink-0 border-b border-slate-200 px-5 py-4">
          <h1 className="text-lg font-semibold text-slate-900">
            Expense Assistant
          </h1>
          <p className="text-sm text-slate-500">
            Ask anything about your expenses
          </p>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="space-y-5">
            {([...(data ?? []), ...loader]).map((item, index) =>
              item.role === 'assistant' ? (
                <div key={item.id ?? index} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white">
                    AI
                  </div>

                  <div className="max-w-[85%]">
                    <div className="rounded-2xl rounded-tl-md bg-slate-100 px-4 py-3 text-sm leading-6 text-slate-700">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {item.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={item.id ?? index} className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-slate-900 px-4 py-3 text-sm leading-6 text-white">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {item.content}
                    </ReactMarkdown>
                  </div>
                </div>
              )
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
        <div className="shrink-0 border-t border-slate-200 p-4 sm:p-5">
          <Formik
            initialValues={{ message: '' }}
            validationSchema={Yup.object().shape({
              message: Yup.string().required('Required'),
            })}
            onSubmit={onSubmit}
          >
            {({
              values,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
            }) => (
              <form onSubmit={handleSubmit} autoComplete="off">
                <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 focus-within:border-slate-400 focus-within:bg-white">
                  <textarea
                    rows={1}
                    placeholder="Ask about your expenses..."
                    className="max-h-32 min-h-[42px] flex-1 resize-none bg-transparent px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    name="message"
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <button
                    type="submit"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition hover:bg-slate-800 disabled:opacity-50"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? '...' : '↑'}
                  </button>
                </div>
              </form>
            )}
          </Formik>
        </div>
      </section>
    </>
  );
}

function ExpensesPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [per_page, setPerPage] = useState(10);
  const { data, error, isLoading, isFetching, refetch } = useGetExpensesQuery({
    search,
    page,
    per_page: 10,
  });

  useEffect(() => {
    refetch();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="flex w-full flex-col">
        <div className="border-b border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Expenses
              </h2>
              <p className="text-sm text-slate-500">
                Manage and review your expenses
              </p>
            </div>
            <button className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800">
              + Add Expense
            </button>
          </div>
          <div className="mt-5">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search expenses..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Total Expenses</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                ₱0
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Transactions</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                0
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-auto">
          {/* Desktop Table */}
          <table className="hidden w-full min-w-[650px] text-left md:table">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  #ID
                </th>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Category
                </th>
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Description
                </th>
                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Total
                </th>
                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Date
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {(data?.data ?? []).map((expense) => (
                <tr
                  key={expense.id}
                  className="group transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900">
                      {expense.id}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                        categoryStyles[expense.category?.id] ?? categoryStyles[1]
                      }`}
                    >
                      {expense.category?.name}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900">
                      {expense.description}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <span className="text-sm font-semibold text-slate-900">
                      {expense.amount}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <span className="text-sm text-slate-500">
                      {moment(expense.created_at).format('LLL')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile Cards */}
          <div className="divide-y divide-slate-100 md:hidden">
            {(data?.data ?? []).map((expense) => (
              <div
                key={expense.id}
                className="p-4 transition hover:bg-slate-50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                        categoryStyles[expense.category?.id] ?? categoryStyles[1]
                      }`}
                    >
                      {expense.id} {expense.category?.name}
                    </span>

                    <h3 className="mt-2 truncate text-sm font-semibold text-slate-900">
                      {expense.description}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {moment(expense.created_at).format('LLL')}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-semibold text-slate-900">
                    {expense.amount}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 h-[600px] w-[500px] max-w-[calc(100vw-3rem)] overflow-hidden rounded-2xl bg-white shadow-2xl">
          <Chat 
            refetchExpenses={refetch}
          />
        </div>
      )}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white shadow-xl transition hover:scale-105 hover:bg-slate-800"
      >
        {isOpen ? '✕' : '💬'}
      </button>
    </div>
  );
}

export default ExpensesPage;